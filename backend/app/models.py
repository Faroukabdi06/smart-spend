from .extensions import db,bcrypt
from sqlalchemy import (Column, String, DateTime, Date, ForeignKey,Float,Enum,Integer)
import uuid
import enum
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy_serializer import SerializerMixin
from datetime import datetime, timezone


# def gen_uuid():
#     return uuid.uuid4()

class Type(enum.Enum):
    INCOME = "INCOME"
    EXPENSE = "EXPENSE"


class User(db.Model,SerializerMixin):
    __tablename__ = "users"

    id = Column(Integer, primary_key = True, unique = True,nullable = False)
    name = Column(String,nullable=False)
    email = Column(String, nullable=False, unique= True)
    phone_number = Column(String, nullable= False, unique= True)
    _password_hash = Column(String, nullable=False )
    created_at = Column(DateTime(timezone=True),default=lambda:datetime.now(timezone.utc))

    transactions = relationship('Transaction', back_populates='user', cascade = "all, delete-orphan")

    serialize_rules = ('-_password_hash',)

    @property
    def password(self):
        raise AttributeError("Invalid password")

    @password.setter
    def password(self,plain_password):
        self._password_hash = bcrypt.generate_password_hash(plain_password).decode("utf-8")

    def check_password(self,plain_password):
        return bcrypt.check_password_hash(self._password_hash,plain_password)


class Transaction(db.Model,SerializerMixin):
    __tablename__ = 'transactions'

    id = Column(Integer,primary_key=True,nullable=False,unique=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String,nullable=False)
    amount = Column(Float,nullable=False)
    transaction_type = Column(Enum(Type,name='type'),nullable=False)
    category = Column(String, nullable= False)
    date = Column(Date,default=datetime.utcnow ,nullable = False)
    created_at = Column(DateTime(timezone = True),default= lambda:datetime.now(timezone.utc))

    user = relationship('User', back_populates='transactions')