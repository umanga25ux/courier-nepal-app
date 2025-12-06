from fastapi import FastAPI
from pydantic import BaseModel
class PriceRequest(BaseModel):
    origin: str
    destination: str
    type: str
    weight: float
app = FastAPI()
@app.post("/estimate")
def estimate(req: PriceRequest):
    distance = 120
    base_slab = {'documents':10, 'clothing':12, 'electronics':20, 'gifts':15, 'medicines':10}
    base = base_slab.get(req.type, 10)
    price = base * req.weight * (1 + distance/100)
    return {'price': round(price+30)}
