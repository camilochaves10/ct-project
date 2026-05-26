from pydantic import BaseModel, EmailStr

class BookingRequest(BaseModel):
    name: str
    email: EmailStr
    phone: str
    service: str
    address: str
    message: str | None = None
    