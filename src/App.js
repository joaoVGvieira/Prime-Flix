import RoutesApp from "./routes";
import Header from "./components/Header";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <RoutesApp />
        <ToastContainer autoClose={3000} theme="dark" />
      </div>
    </BrowserRouter>
  );
}

export default App;