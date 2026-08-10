import Header from './Components/Static/Header'
import Footer from './Components/Static/Footer'
import Home from './Components/Pages/Homepage/Home'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-900 flex flex-col justify-between">
      <Header />
      <main className="flex-grow">
        <Home />
      </main>
      <Footer />
    </div>
  )
}

export default App
