let m = String

export function levelP(s){ 
    let rz = ['healthy','wounder','critical']  
    
    if (s.health>50){m = (rz[0])}  
    if ((s.health >= 15) && (s.health <= 50)){m = (rz[1])}           
    if (s.health < 15){m = (rz[2])}
    
    return m
    
}