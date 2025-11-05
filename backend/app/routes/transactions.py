from app.models import Transaction,User
from app.extensions import db
from flask_jwt_extended import get_jwt_identity,jwt_required
from flask import request,jsonify,Blueprint
from datetime import datetime

transactions_bp = Blueprint('transactions',__name__)


@transactions_bp.route('/transaction',methods=["GET"])
@jwt_required()
def get_transactions():
    user_id = get_jwt_identity()
    transactions = Transaction.query.filter_by(user_id=user_id).all()

    return jsonify({
        "transactions":[{
        "id": transaction.id,
        "title": transaction.title,
        "amount": transaction.amount,
        "transaction_type": transaction.transaction_type.value,
        "category": transaction.category,
        "date": transaction.date.isoformat() if transaction.date else None,
        "created_at": transaction.created_at.isoformat() if transaction.created_at else None
        }
        for transaction in transactions
    ]
    }),200




@transactions_bp.route('/transaction/<int:id>',methods=['GET'])
@jwt_required()
def get_transaction(id):
    user_id = get_jwt_identity()

    transaction = Transaction.query.filter_by(id=id,user_id=user_id).first()

    if not transaction:
        return jsonify({"msg":"transaction not found"}),404

    return jsonify({
        "id": transaction.id,
        "title": transaction.title,
        "amount": transaction.amount,
        "transaction_type": transaction.transaction_type.value,
        "category": transaction.category,
        "date": transaction.date.isoformat() if transaction.date else None,
        "created_at": transaction.created_at.isoformat() if transaction.created_at else None

    }),200



@transactions_bp.route('/create/transaction', methods=['POST'])
@jwt_required()
def create_transaction():
    user_id = get_jwt_identity()
    data = request.get_json()

    title = data.get('title')
    amount = data.get('amount')
    transaction_type = data.get('transaction_type')
    category = data.get('category')

    if not all([title, amount, transaction_type, category]):
        return jsonify({"msg": "Missing required fields"}), 400

    try:
        transaction = Transaction(
            user_id=user_id,
            title=title,
            amount=amount,
            transaction_type=transaction_type,
            category=category,
        )

        db.session.add(transaction)
        db.session.commit()

        return jsonify({"msg": "Transaction created successfully"}), 201

    except Exception as e:
        db.session.rollback()
        print("❌ ERROR:", e)
        return jsonify({"error": str(e)}), 500




@transactions_bp.route('/transaction/<int:id>',methods=["PATCH"])
@jwt_required()
def update_transaction(id):
    user_id = get_jwt_identity()
    data = request.get_json()

    transaction = Transaction.query.filter_by(user_id=user_id,id=id).first()

    if not transaction:
        return jsonify({"msg":"transaction not found"}),404

    if "title" in data:
        transaction.title = data["title"]
    if "amount" in data:
        transaction.amount = data["amount"]
    if "transaction_type" in data:
        transaction.transaction_type = data["transaction_type"]
    if "category" in data:
        transaction.category = data["category"]
    if "date" in data:
        try:
            transaction.date = datetime.fromisoformat(data["date"])
        except ValueError:
            return jsonify({"msg":"Invalid date format"}),400

    db.session.commit()

    return jsonify({
        "msg": "Transaction updated successfully",
        "transaction": {
            "id": transaction.id,
            "title": transaction.title,
            "amount": transaction.amount,
            "transaction_type": transaction.transaction_type.value,
            "category": transaction.category,
            "date": transaction.date.isoformat() if transaction.date else None,
            "created_at": transaction.created_at.isoformat() if transaction.created_at else None
        }
    }), 200


@transactions_bp.route('/transaction/<int:id>',methods=['DELETE'])
@jwt_required()
def delete_transaction(id):
    user_id = get_jwt_identity()

    transaction = Transaction.query.filter_by(user_id=user_id,id=id).first()

    if  not transaction:
        return jsonify({"msg":"Transaction not found"}),404

    db.session.delete(transaction)
    db.session.commit()

    return jsonify({"msg":"Transaction deleted successfully"}),200

