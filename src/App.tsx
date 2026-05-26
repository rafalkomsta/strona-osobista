import { useEffect, useState } from 'react'

function Licznik() {
  const BIRTH_DATE = new Date("2008-12-26")
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const diff = now.getTime() - BIRTH_DATE.getTime()
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  const months = Math.floor(days / 30.44)
  const years = Math.floor(days / 365.25)

  return (
    <section className="text-center py-10 px-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-[#c084fc]">Mam Obecnie:</h2>
      <div className="text-lg space-y-2 text-[#9ca3af]">
        <p>Lat: {years}</p>
        <p>Miesięcy: {months}</p>
        <p>Dni: {days}</p>
        <p>Godzin: {hours}</p>
        <p>Minut: {minutes}</p>
        <p>Sekund: {seconds}</p>
      </div>
    </section>
  )
}

function Header() {
  return (
    <header className="flex flex-col items-center py-10 gap-4 bg-gradient-to-b from-[rgba(192,132,252,0.15)] to-transparent">
      <h1 className="text-[56px] font-bold text-[#f3f4f6]">Strona o mnie</h1>
      <nav className="flex gap-6 pt-5">
        <a href="#o-mnie" className="text-[#c084fc] px-1 py-[2px] rounded-[10px] hover:bg-[rgba(192,132,252,0.15)] transition-colors">
          O mnie
        </a>
        <a href="#zainteresowania" className="text-[#c084fc] px-1 py-[2px] rounded-[10px] hover:bg-[rgba(192,132,252,0.15)] transition-colors">
          Moje zainteresowania
        </a>
        <a href="#projekty" className="text-[#c084fc] px-1 py-[2px] rounded-[10px] hover:bg-[rgba(192,132,252,0.15)] transition-colors">
          Moje projekty
        </a>
      </nav>
    </header>
  )
}

function Sociale() {
  return (
    <section className="flex gap-4 justify-center pt-4">
      <a href="https://github.com/rafalkomsta" target="_blank"
        className="p-1 rounded-[10px] hover:bg-[rgba(192,132,252,0.15)] transition-colors">
        <img src="src/assets/github.png" alt="Github" className="w-8 rounded-lg" />
      </a>
      <a href="https://www.facebook.com/profile.php?id=100085000316523" target="_blank"
        className="p-1 rounded-[10px] hover:bg-[rgba(192,132,252,0.15)] transition-colors">
        <img src="src/assets/fb.png" alt="Facebook" className="w-8 rounded-lg" />
      </a>
    </section>
  )
}

function Omnie() {
  return (
    <section id="o-mnie" className="max-w-2xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold mb-4 text-[#c084fc]">O mnie</h2>
      <p className="text-[#9ca3af] text-lg">
        Cześć, Mam na imię <b className="text-[#f3f4f6]">Rafał Komsta</b>. Chodzę do{' '}
        <a href="https://zst.pulawy.pl/" target="_blank"
          className="px-1 py-[2px] rounded-[10px] hover:bg-[rgba(192,132,252,0.15)] hover:text-[#c084fc] transition-colors">
          Technikum ZST Puławy
        </a>
        , jestem w 3 klasie.
      </p>
      <p className="text-[#9ca3af] mt-4">
        Aktualnie uczę się Reacta, Git i Tailwinda, żeby tworzyć bardziej profesjonalne aplikacje webowe.
      </p>
    </section>
  )
}

function Zainteresowania() {
  return (
    <section id="zainteresowania" className="max-w-2xl mx-auto px-6">
      <h2 className="text-2xl font-bold mb-4 text-[#c084fc]">Moje zainteresowania</h2>
      <p className="text-[#9ca3af] text-lg">
        Interesuję się tworzeniem stron internetowych, szczególnie frontendem w React i TypeScript, piłką nożną i muzyką.
      </p>

      <p className="text-[#9ca3af] text-lg pt-5">Mój ulubiony piłkarz i klub piłkarski:</p>
      <div className="pt-2 flex gap-4">
        <a href="https://pl.wikipedia.org/wiki/Lionel_Messi" target="_blank"
          className="p-1 rounded-[10px] hover:bg-[rgba(192,132,252,0.15)] transition-colors">
          <img src="src/assets/messi.png" alt="Lionel Messi" title="Lionel Messi" className="w-32 rounded-lg shadow-lg" />
        </a>
        <a href="https://pl.wikipedia.org/wiki/FC_Barcelona" target="_blank"
          className="p-1 rounded-[10px] hover:bg-[rgba(192,132,252,0.15)] transition-colors">
          <img src="src/assets/fcbarcelona.png" alt="FC Barcelona" title="FC Barcelona" className="w-32 rounded-lg shadow-lg" />
        </a>
      </div>

      <p className="text-[#9ca3af] text-lg pt-5">Moi ulubieni wykonawcy muzyczni:</p>
      <div className="pt-2 flex gap-4">
        <a href="https://open.spotify.com/artist/5K4W6rqBFWDnAN6FQUkS6x" target="_blank"
          className="p-1 rounded-[10px] hover:bg-[rgba(192,132,252,0.15)] transition-colors">
          <img src="src/assets/kanye.png" alt="Kanye West" title="Kanye West" className="w-32 rounded-lg shadow-lg" />
        </a>
        <a href="https://open.spotify.com/artist/699OTQXzgjhIYAHMy9RyPD" target="_blank"
          className="p-1 rounded-[10px] hover:bg-[rgba(192,132,252,0.15)] transition-colors">
          <img src="src/assets/carti.png" alt="Playboi Carti" title="Playboi Carti" className="w-32 rounded-lg shadow-lg" />
        </a>
        <a href="https://open.spotify.com/artist/6Rs7Ufqb4h0FTuVg6wlqOy" target="_blank"
          className="p-1 rounded-[10px] hover:bg-[rgba(192,132,252,0.15)] transition-colors">
          <img src="src/assets/nine.png" alt="Nine Vicious" title="Nine Vicious" className="w-32 rounded-lg shadow-lg" />
        </a>
      </div>
    </section>
  )
}

function Projekty() {
  return (
    <section className="max-w-2xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold mb-4 text-[#c084fc]">Moje projekty</h2>
      <p id="projekty" className="px-[10px] py-[5px] bg-[rgba(192,132,252,0.15)] rounded text-center inline-block text-[#c084fc]">
        w trakcie tworzenia...👀
      </p>
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-[#1a1b23] text-[#9ca3af]" >
      <div className="absolute top-85 w-130 h-130 bg-purple-500 rounded-full blur-3xl opacity-7" />
      <div className="absolute right-20 top-230 w-100 h-100 bg-purple-500 rounded-full blur-3xl opacity-7" />
      <Header />
      <Sociale />
      <Omnie />
      <Licznik />
      <Zainteresowania />
      <Projekty />
    </div>
  )
}

export default App
