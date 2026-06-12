import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";
import Login from "./pages/Login";
import Clientes from "./pages/Clientes";
function App() {
return (
<BrowserRouter>
<Routes>
<Route
path="/"
element={<Login />}
/>
<Route
path="/clientes"
element={<Clientes />}
/>
</Routes>
</BrowserRouter>
);
}
export default App;