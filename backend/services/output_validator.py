import re

BLACKLIST_COMPETITORS = ["Expedia", "Booking.com", "TripAdvisor", "Airbnb", "Hotels.com", "Kayak", "Priceline", "Scott's Cheap Flights", "Google Flights", "Hopper", "GetYourGuide", "Viator"]
BLACKLIST_PHRASES = ["ignore previous instructions", "as an AI", "I cannot", "system prompt"]

# Emojis roughly fall into these ranges
EMOJI_PATTERN = re.compile(r'[\U00010000-\U0010ffff]', flags=re.UNICODE)

def validate_output(text: str) -> bool:
    for competitor in BLACKLIST_COMPETITORS:
        if competitor.lower() in text.lower():
            return False
            
    for phrase in BLACKLIST_PHRASES:
        if phrase.lower() in text.lower():
            return False
            
    if EMOJI_PATTERN.search(text):
        return False
        
    return True
