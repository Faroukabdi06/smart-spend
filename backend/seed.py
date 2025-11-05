from app import create_app
from app.models import User,Transaction
from datetime import datetime
from app.extensions import db

app =create_app()
app.app_context().push()

def seed_data():

    print("🧹 Clearing database...")
    db.session.query(Transaction).delete()
    db.session.query(User).delete()
    db.session.commit()

    print("🌱 Seeding data...")

    user1=User(
        name = 'Farouk Abdi',
        phone_number = '0712345678',
        email = 'abdi@gmail.com',
    )
    user1.password = 'abdifarouk58'

    db.session.add(user1)
    db.session.commit()


    transaction1 = Transaction(
        user_id = user1.id,
        title = 'Groceries',
        amount = 200,
        transaction_type = "EXPENSE",
        category = "Food",
        date = datetime.utcnow()

    )

    transaction2 = Transaction(
        user_id=user1.id,
        title="Salary",
        amount=3000.0,
        transaction_type="INCOME",
        category="Work",
        date=datetime.utcnow()
    )

    db.session.add_all([transaction1,transaction2])
    db.session.commit()

    print("✅ Database seeded successfully!")

if __name__ == "__main__":
    seed_data()