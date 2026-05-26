from fastapi import FastAPI
from fastapi.middle.cors import CORSMiddleware

from app.schemas import BookingRequest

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
    return {
        "message": "Booking request received",
        "booking": booking,
    }