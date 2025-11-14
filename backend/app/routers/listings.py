from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas
from ..database import get_db

router = APIRouter(prefix="/api/listings", tags=["listings"])


@router.get("/", response_model=List[schemas.ListingResponse])
def get_listings(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get all listings"""
    listings = db.query(models.Listing).offset(skip).limit(limit).all()
    return listings


@router.get("/{listing_id}", response_model=schemas.ListingResponse)
def get_listing(listing_id: int, db: Session = Depends(get_db)):
    """Get a single listing by ID"""
    listing = db.query(models.Listing).filter(models.Listing.id == listing_id).first()
    if listing is None:
        raise HTTPException(status_code=404, detail="Listing not found")
    return listing


@router.post("/", response_model=schemas.ListingResponse, status_code=201)
def create_listing(listing: schemas.ListingCreate, db: Session = Depends(get_db)):
    """Create a new listing"""
    db_listing = models.Listing(**listing.dict())
    db.add(db_listing)
    db.commit()
    db.refresh(db_listing)
    return db_listing

