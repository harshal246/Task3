export function setWithExpiry(key, value, ttl) {
    const now = new Date();
  
    const item = {
      value: value,
      expiry: now.getTime() + ttl,
    };
    localStorage.setItem(key, JSON.stringify(item));
  }


export function getItemName(){
    try{
        const name=JSON.parse(localStorage.getItem("data"))
    return name["value"]["username"]
    }
    catch{
        return "Err"
    }
}