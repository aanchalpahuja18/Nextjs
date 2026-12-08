// This code will work only in the client component and not in the server component
import "client-only"

export function add(a: number, b:number ){
    return a + b;
}

export function subtract(a: number, b:number ){
    return a - b;
}