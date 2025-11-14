from pydantic import BaseModel
from typing import Optional


class ListingBase(BaseModel):
    name: str
    description: str
    address: str
    phone: str
    email: str
    category: str
    price: float
    image_url: Optional[str] = None


class ListingCreate(ListingBase):
    pass


class ListingResponse(ListingBase):
    id: int

    class Config:
        from_attributes = True

