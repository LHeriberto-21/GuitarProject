import Guitar from "./components/Guitar";
import Header from "./components/Header";
import { useCart } from "./hooks/useCart";

function App() {

    const { data, cart, addToCart, removeFromCart, reduceQuantities, increaseQuantity, deleteItems,isEmpty, cartTotal } = useCart();
    
    

    return (
    <>

    <Header //carrito de compras
        cart = {cart}
        removeFromCart = {removeFromCart}
        reduceQuantities = {reduceQuantities}
        increaseQuantity = {increaseQuantity}
        deleteItems = {deleteItems}
        isEmpty = {isEmpty}
        cartTotal = {cartTotal}
    />
    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5"> {/* en parametros de la funcion, se le puede poner cualquier nombre para poder mappear cada uno de los objetos dentro del state*/}
            
            {data.map (( guitar ) => ( // genera un nuevo array por cada producto que hay en la base de datos. Genera un componente por cada elemento en ese arreglo

                    //PROPS: se comunican entre ellos. Del padre hacia al hijo, no al reves
                    <Guitar
                    //nombre del prop,
                        key = {guitar.id} // se pueden pasar datos, objets, funciones, states y mas
                        guitar = {guitar}
                        addToCart = {addToCart}
                        //nombre del prop = valor del prop
                    />
            ))};
        </div>
    </main>


    <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
            <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
        </div>
    </footer>

    </>
)
}

export default App
