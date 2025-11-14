"""Script to seed the database with sample business listings"""
from app.database import SessionLocal, init_db
from app.models import Listing

def seed_database():
    """Add sample listings to the database"""
    init_db()
    db = SessionLocal()
    
    # Check if listings already exist
    existing_count = db.query(Listing).count()
    if existing_count > 0:
        print(f"Database already has {existing_count} listings. Skipping seed.")
        db.close()
        return
    
    sample_listings = [
        Listing(
            name="Cozy Downtown Cafe",
            description="A charming cafe in the heart of downtown, serving artisanal coffee and fresh pastries. Perfect for morning meetings or afternoon relaxation.",
            address="123 Main Street, Downtown",
            phone="(555) 123-4567",
            email="info@cozycafe.com",
            category="Restaurant",
            price=25.00,
            image_url="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800"
        ),
        Listing(
            name="Green Leaf Yoga Studio",
            description="Peaceful yoga studio offering classes for all levels. Features natural lighting, bamboo floors, and a zen garden. Drop-in classes available.",
            address="456 Peaceful Lane, Wellness District",
            phone="(555) 234-5678",
            email="hello@greenleafyoga.com",
            category="Fitness",
            price=35.00,
            image_url="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800"
        ),
        Listing(
            name="Tech Hub Co-Working Space",
            description="Modern co-working space with high-speed internet, private meeting rooms, and 24/7 access. Perfect for freelancers and startups.",
            address="789 Innovation Drive, Tech Park",
            phone="(555) 345-6789",
            email="contact@techhub.com",
            category="Workspace",
            price=150.00,
            image_url="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800"
        ),
        Listing(
            name="Bella Vista Boutique Hotel",
            description="Boutique hotel with stunning city views, rooftop bar, and personalized service. Each room uniquely decorated with local art.",
            address="321 Skyline Boulevard, Uptown",
            phone="(555) 456-7890",
            email="reservations@bellavista.com",
            category="Accommodation",
            price=199.00,
            image_url="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
        ),
        Listing(
            name="Sunset Beach Surf School",
            description="Learn to surf with experienced instructors. All equipment provided. Perfect for beginners and families. Group and private lessons available.",
            address="567 Ocean Drive, Beachfront",
            phone="(555) 567-8901",
            email="ride@sunsetbeachsurf.com",
            category="Entertainment",
            price=75.00,
            image_url="https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800"
        ),
        Listing(
            name="Gourmet Garden Restaurant",
            description="Farm-to-table restaurant featuring seasonal menus and locally sourced ingredients. Award-winning chef, intimate atmosphere, perfect for special occasions.",
            address="890 Farm Road, Agricultural District",
            phone="(555) 678-9012",
            email="dine@gourmetgarden.com",
            category="Restaurant",
            price=85.00,
            image_url="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"
        ),
        Listing(
            name="Mountain View Hiking Tours",
            description="Guided hiking tours through scenic mountain trails. Suitable for all fitness levels. Includes transportation, equipment, and trail snacks.",
            address="111 Trailhead Way, Mountain Base",
            phone="(555) 789-0123",
            email="explore@mountainview.com",
            category="Outdoor",
            price=65.00,
            image_url="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
        ),
        Listing(
            name="Zen Spa & Wellness Center",
            description="Full-service spa offering massages, facials, and wellness treatments. Relaxation rooms, sauna, and steam room included. Book your escape today.",
            address="222 Serenity Street, Wellness Plaza",
            phone="(555) 890-1234",
            email="relax@zenspa.com",
            category="Wellness",
            price=120.00,
            image_url="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800"
        ),
    ]
    
    for listing in sample_listings:
        db.add(listing)
    
    db.commit()
    print(f"Successfully seeded {len(sample_listings)} listings!")
    db.close()

if __name__ == "__main__":
    seed_database()

