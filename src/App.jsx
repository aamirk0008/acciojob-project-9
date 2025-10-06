import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Provider } from "react-redux"
import { store } from "./lib/store"
import HomeView from "./components/home-view"
import DetailView from "./components/detail-view"

function App() {

  return (
<Provider store={store}>
      <BrowserRouter>
        <main className="min-h-dvh bg-background text-foreground">
          <header className="border-b border-border">
            <div className="mx-auto max-w-6xl px-4 py-4">
              <h1 className="text-lg font-semibold tracking-tight text-pretty">Social Media App</h1>
            </div>
          </header>

          <section className="mx-auto max-w-6xl px-4 py-6">
            <Routes>
              <Route path="/" element={<HomeView />} />
              <Route path="/item/:id" element={<DetailView />} />
            </Routes>
          </section>
        </main>
      </BrowserRouter>
    </Provider>
  )
}

export default App
