import os
import resend
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middle.cors import CORSMiddleware

from app.schemas import BookingRequest

load_dotenv()

resend.api_key = os.getenv("RESEND_API_KEY")

app = FastAPI(title="Clean Tangerine API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}


@app.post('/bookings')
def create_booking(booking: BookingRequest):

    email_body = f"""
    New Cleaning Request
    
    Name: {booking.name}
    Email: {booking.email}
    Phone: {booking.phone}
    Service: {booking.service}
    Address: {booking.address}

    Message:
    {booking.message}
    """

    resend.Emails.send(
        {
            "from": "Clean Tangerine <onboarding@resend.dev>",
            "to": ["cam@cleantangerine.com"],
            "subject": "New Clean Tangerine Booking Request",
            "text": email_body,
        }
    )

    return {
        "message": "Booking request sent successfully"
    }