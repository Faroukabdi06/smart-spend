from app.models import User
from app.extensions import db
from flask import request, Blueprint, jsonify
from flask_jwt_extended import create_access_token,create_refresh_token,jwt_required, get_jwt_identity


auth_bp = Blueprint('auth',__name__)

@auth_bp.route("/signup",methods=['POST'])
def signup():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    phone_number = data.get('phone_number')
    password = data.get('password')

    if not all([name,email,phone_number,password]):
        return jsonify({'msg':'name,email,phone_number and password required'}),400

    if User.query.filter_by(email=email).first():
        return jsonify({"msg":"email already exists"}),409

    if User.query.filter_by(phone_number=phone_number).first():
        return jsonify({'msg': 'phone number already exists'}),409

    user = User(
        name = name,
        email = email,
        phone_number = phone_number
    )
    user.password = password

    db.session.add(user)
    db.session.commit()

    return jsonify({"msg":"signup was successfull"}),201


@auth_bp.route("/login",methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({'msg':'email and password required'}),400

    user = User.query.filter_by(email=email).first()

    if user and user.check_password(password):
        access_token = create_access_token(identity=user.id)
        refresh_token = create_refresh_token(identity=user.id)
        return jsonify({
            "msg":"Login successfull",
            'access_token':access_token,
            'refresh_token': refresh_token,
            "user":{
                'id':str(user.id),
                'email': user.email,
                'phone_number': user.phone_number
            }
            }),200

    return jsonify({'msg':"invalid credentials"}),401


@auth_bp.route('/refresh',methods=['POST'])
@jwt_required(refresh=True)
def refresh():
    current_user = get_jwt_identity()
    new_access_token = create_access_token(identity=current_user)
    return jsonify({"access_token":new_access_token}),200

@auth_bp.route('/profile',methods=['GET'])
@jwt_required()
def profile():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user:
        return jsonify({"msg":"user not found"}),404
    return jsonify({
        "name":user.name,
        "email":user.email,
        "phone_number": user.phone_number,
        "created_at":user.created_at.isoformat()

    }),200

