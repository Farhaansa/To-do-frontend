import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './ui/AppLayout'
import Home from './pages/Home'
import Todo from './pages/Todo'
import Login from './pages/Login'
import PageNotFound from './ui/PageNotFound'
import SignUp from './pages/SignUp'
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './features/Authentication/AuthProvider'
import PrivateRoute from './features/Authentication/PrivateRoute'
function App() {


  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<PrivateRoute element={<AppLayout />} />}>
              <Route path="/" element={<Home />} />
              <Route path="/todos" element={<Todo />} />
            </Route>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
      <Toaster
        position='top-center'
        gutter={10}
        toastOptions={{
          duration: 3500,
          style: {
            fontFamily: "'Caveat', cursive",
            fontSize: '18px',
            background: '#fdfaf4',
            color: '#1a1a2e',
            border: '1px solid #b8cce4',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            padding: '10px 16px',
          },
          success: { iconTheme: { primary: '#10b981', secondary: '#fdfaf4' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#fdfaf4' } },
        }}
      />
    </>
  )
}

export default App

