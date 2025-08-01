from flask import Blueprint, jsonify, request
from src.models.user import User, AdView, db
from datetime import datetime
import time

user_bp = Blueprint('user', __name__)

# Minimum time between ad views (in seconds) to prevent spam
MIN_AD_INTERVAL = 30  # 30 seconds
AD_REWARD_AMOUNT = 0.001  # $0.001 per ad view (adjust based on your CPM)

@user_bp.route('/users', methods=['GET'])
def get_users():
    users = User.query.all()
    return jsonify([user.to_dict() for user in users])

@user_bp.route('/users/register', methods=['POST'])
def register_user():
    """Register a new user from Telegram"""
    data = request.json
    
    # Check if user already exists
    existing_user = User.query.filter_by(telegram_id=data['telegram_id']).first()
    if existing_user:
        return jsonify(existing_user.to_dict()), 200
    
    # Create new user
    user = User(
        telegram_id=data['telegram_id'],
        username=data.get('username'),
        first_name=data.get('first_name'),
        last_name=data.get('last_name')
    )
    db.session.add(user)
    db.session.commit()
    return jsonify(user.to_dict()), 201

@user_bp.route('/users/<int:telegram_id>', methods=['GET'])
def get_user_by_telegram_id(telegram_id):
    """Get user by Telegram ID"""
    user = User.query.filter_by(telegram_id=telegram_id).first_or_404()
    return jsonify(user.to_dict())

@user_bp.route('/users/<int:telegram_id>/watch-ad', methods=['POST'])
def watch_ad(telegram_id):
    """Record an ad view and reward the user"""
    user = User.query.filter_by(telegram_id=telegram_id).first_or_404()
    
    # Check if user can watch another ad (rate limiting)
    if user.last_ad_view:
        time_since_last_ad = (datetime.utcnow() - user.last_ad_view).total_seconds()
        if time_since_last_ad < MIN_AD_INTERVAL:
            return jsonify({
                'error': 'Too soon to watch another ad',
                'wait_time': MIN_AD_INTERVAL - int(time_since_last_ad)
            }), 429
    
    # Get request data
    data = request.json or {}
    ad_id = data.get('ad_id', 'monetag_ad')
    
    # Create ad view record
    ad_view = AdView(
        user_id=user.id,
        ad_id=ad_id,
        reward_amount=AD_REWARD_AMOUNT,
        ip_address=request.remote_addr,
        user_agent=request.headers.get('User-Agent', '')[:500]
    )
    
    # Update user stats
    user.balance += AD_REWARD_AMOUNT
    user.total_earned += AD_REWARD_AMOUNT
    user.ads_watched += 1
    user.last_ad_view = datetime.utcnow()
    
    db.session.add(ad_view)
    db.session.commit()
    
    return jsonify({
        'success': True,
        'reward': AD_REWARD_AMOUNT,
        'new_balance': user.balance,
        'total_earned': user.total_earned,
        'ads_watched': user.ads_watched
    })

@user_bp.route('/users/<int:telegram_id>/balance', methods=['GET'])
def get_user_balance(telegram_id):
    """Get user's current balance and stats"""
    user = User.query.filter_by(telegram_id=telegram_id).first_or_404()
    
    # Calculate time until next ad can be watched
    next_ad_available = 0
    if user.last_ad_view:
        time_since_last_ad = (datetime.utcnow() - user.last_ad_view).total_seconds()
        if time_since_last_ad < MIN_AD_INTERVAL:
            next_ad_available = MIN_AD_INTERVAL - int(time_since_last_ad)
    
    return jsonify({
        'balance': user.balance,
        'total_earned': user.total_earned,
        'ads_watched': user.ads_watched,
        'next_ad_available_in': next_ad_available,
        'can_watch_ad': next_ad_available == 0
    })

@user_bp.route('/users/<int:telegram_id>/history', methods=['GET'])
def get_user_history(telegram_id):
    """Get user's ad viewing history"""
    user = User.query.filter_by(telegram_id=telegram_id).first_or_404()
    
    # Get recent ad views (last 50)
    ad_views = AdView.query.filter_by(user_id=user.id)\
                          .order_by(AdView.timestamp.desc())\
                          .limit(50)\
                          .all()
    
    return jsonify({
        'user': user.to_dict(),
        'recent_ad_views': [view.to_dict() for view in ad_views]
    })

@user_bp.route('/stats', methods=['GET'])
def get_stats():
    """Get overall platform statistics"""
    total_users = User.query.count()
    total_ad_views = AdView.query.count()
    total_rewards_paid = db.session.query(db.func.sum(AdView.reward_amount)).scalar() or 0
    
    return jsonify({
        'total_users': total_users,
        'total_ad_views': total_ad_views,
        'total_rewards_paid': round(total_rewards_paid, 6)
    })
