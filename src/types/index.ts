export type Guitar = {
    id: number
    name: string
    image: string
    description: string
    price: number
}

export type CartItem = Guitar & {
    quantity: number
}



// export interface GuitarItem extends Guitar {
//     quantity: number
// }


//usar algo asi como un constructor, Con Pick, podemos poner las llaves que queremos heredar de Guitar
// export type GuitarItem = Pick<Guitar, 'id' | 'name' | 'price' > & {
//     quantity: number
// }
