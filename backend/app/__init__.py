from flask import Flask
from .config import Config
from .extensions import cors, migrate, db, jwt, bcrypt

from app.routes.auth import auth_bp
from app.routes.transactions import transactions_bp

from app.models import User,Transaction

def create_app():

    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)
    migrate.init_app(app,db)
    jwt.init_app(app)
    cors.init_app(app,resources={r"/*": {"origins": "https://smart-spend-delta.vercel.app"}})
    bcrypt.init_app(app)


    app.register_blueprint(auth_bp,url_prefix = "/api/auth")
    app.register_blueprint(transactions_bp,url_prefix = "/api/transactions")

    @app.route("/")
    def index():
        return {"msg": "API is running"}, 200


    return app