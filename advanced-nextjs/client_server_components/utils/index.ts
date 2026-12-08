// This code will work only in the server component and not in the client component
import "server-only"

export function add(a: number, b:number ){
    return a + b;
}

export function subtract(a: number, b:number ){
    return a - b;
}