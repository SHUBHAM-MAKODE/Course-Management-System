import ReactDOM from 'react-dom/client'
import App from './App'
import { Toaster } from 'react-hot-toast'
import AuthContext from './Components/context/AuthContext'
let root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
    <AuthContext>
        <App />
        <Toaster />
    </AuthContext>
)