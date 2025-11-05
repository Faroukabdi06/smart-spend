import os
from dotenv import load_dotenv
from datetime import timedelta

load_dotenv()

class Config:
    SECRET_KEY= os.getenv("SECRET_KEY","secretkey")
    JWT_SECRET_KEY=os.getenv('JWT_SECRET_KEY','jwtsecretkey')
    SQLALCHEMY_DATABASE_URI=os.getenv('DATABASE_URL','sqlite:///expensedb')
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(minutes=60)
    JWT_REFRESH_TOKEN_EXPIRES = timedelta(days=30)