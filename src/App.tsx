import { useEffect, useState } from 'react'
import {
  Activity,
  CalendarDays,
  ChartNoAxesCombined,
  CircleUserRound,
  Dumbbell,
  Home,
  Menu,
  Moon,
  Sun,
  X,
  Plus,
  Check,
  Clock,
  Target,
  Trash2,
  ChevronRight,
} from 'lucide-react'

type Tab = 'Inici' | 'Entrenament' | 'Calendari' | 'Progrés' | 'Perfil'

type Training = {
  id: string
  title: string
  sport: string
  date: string
  duration: number
  completed: boolean
}

const initialTrainings: Training[] = [
  {
    id: '1',
    title: 'Sessió de tècnica',
    sport: 'Hoquei patins',
    date: new Date().toISOString().slice(0, 10),
    duration: 60,
    completed: false,
  },
]

const navigation: { name: Tab; icon: typeof Home }[] = [
  { name: 'Inici', icon: Home },
  { name: 'Entrenament', icon: Dumbbell },
  { name: 'Calendari', icon: CalendarDays },
  { name: 'Progrés', icon: ChartNoAxesCombined },
  { name: 'Perfil', icon: CircleUserRound },
]

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('Inici')
  const [trainings, setTrainings] = useState<Training[]>(() => {
    try {
      const saved = localStorage.getItem('sportai-trainings')
      return saved ? JSON.parse(saved) as Training[] : initialTrainings
    } catch {
      return initialTrainings
    }
  })
  const [darkMode, setDarkMode] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [sport, setSport] = useState('Hoquei patins')
  const [duration, setDuration] = useState('60')

  useEffect(() => {
    localStorage.setItem('sportai-trainings', JSON.stringify(trainings))
  }, [trainings])

  const today = new Date().toISOString().slice(0, 10)
  const todayTrainings = trainings.filter(item => item.date === today)
  const completed = trainings.filter(item => item.completed).length
  const totalMinutes = trainings
    .filter(item => item.completed)
    .reduce((sum, item) => sum + item.duration, 0)

  function addTraining() {
    if (!title.trim()) return

    const newTraining: Training = {
      id: crypto.randomUUID(),
      title: title.trim(),
      sport,
      date: today,
      duration: Number(duration) || 60,
      completed: false,
    }

    setTrainings(current => [...current, newTraining])
    setTitle('')
    setShowForm(false)
  }

  function toggleTraining(id: string) {
    setTrainings(current =>
      current.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    )
  }

  function deleteTraining(id: string) {
    setTrainings(current => current.filter(item => item.id !== id))
  }

  const pageClass = darkMode
    ? 'bg-[#080d18] text-white'
    : 'bg-slate-100 text-slate-900'

  const panelClass = darkMode
    ? 'bg-[#111a2b] border-slate-800'
    : 'bg-white border-slate-200'

  return (
    <div className={`min-h-screen ${pageClass} transition-colors`}>
      <header className="sticky top-0 z-30 border-b border-slate-800/70 bg-[#080d18]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-2">
              <Activity size={25} />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-wide">SportAI</h1>
              <p className="text-xs text-blue-400">SPORTS INTELLIGENCE</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="rounded-xl p-3 hover:bg-slate-700"
              aria-label="Canviar tema"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-xl p-3 hover:bg-slate-700"
              aria-label="Obrir menú"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="absolute right-5 top-20 z-40 w-64 rounded-2xl border border-slate-700 bg-[#111a2b] p-3 shadow-2xl">
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => {
                setActiveTab(name)
                setMenuOpen(false)
              }}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left hover:bg-blue-600/20"
            >
              <Icon size={19} />
              {name}
            </button>
          ))}
        </div>
      )}

      <main className="mx-auto max-w-7xl px-5 py-8 pb-28">
        {activeTab === 'Inici' && (
          <div className="space-y-7">
            <section>
              <p className="text-sm font-semibold text-blue-400">
                EL TEU ESPAI ESPORTIU
              </p>
              <h2 className="mt-2 text-3xl font-black md:text-4xl">
                Benvingut a SportAI
              </h2>
              <p className="mt-2 text-slate-400">
                Organitza, entrena i segueix la teva evolució.
              </p>
            </section>

            <section className="grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Entrenaments', value: trainings.length, icon: Dumbbell },
                { label: 'Completats', value: completed, icon: Check },
                { label: 'Minuts entrenats', value: totalMinutes, icon: Clock },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className={`rounded-2xl border p-5 ${panelClass}`}>
                  <Icon className="text-blue-400" size={23} />
                  <p className="mt-5 text-3xl font-black">{value}</p>
                  <p className="mt-1 text-sm text-slate-400">{label}</p>
                </div>
              ))}
            </section>

            <section className={`rounded-3xl border p-6 ${panelClass}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-400">AVUI</p>
                  <h3 className="mt-1 text-xl font-bold">El teu entrenament</h3>
                </div>
                <CalendarDays className="text-blue-400" size={27} />
              </div>

              <div className="mt-5 space-y-3">
                {todayTrainings.length === 0 ? (
                  <p className="text-sm text-slate-400">
                    Encara no tens cap entrenament programat per avui.
                  </p>
                ) : todayTrainings.map(item => (
                  <TrainingCard
                    key={item.id}
                    item={item}
                    onToggle={toggleTraining}
                    onDelete={deleteTraining}
                    darkMode={darkMode}
                  />
                ))}
              </div>

              <button
                onClick={() => {
                  setActiveTab('Entrenament')
                  setShowForm(true)
                }}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-bold hover:bg-blue-500"
              >
                <Plus size={19} />
                Afegir entrenament
              </button>
            </section>

            <section className="rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-950 to-[#111a2b] p-6">
              <div className="flex items-center gap-3">
                <Target className="text-blue-400" size={26} />
                <h3 className="text-xl font-bold">Objectiu SportAI</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                La constància és la base del progrés. Registra les sessions,
                revisa la teva evolució i adapta els teus entrenaments.
              </p>
            </section>
          </div>
        )}

        {activeTab === 'Entrenament' && (
          <section>
            <PageTitle title="Entrenaments" subtitle="Gestiona les teves sessions esportives." />
            <button
              onClick={() => setShowForm(!showForm)}
              className="mb-6 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold"
            >
              <Plus size={19} /> Nova sessió
            </button>

            {showForm && (
              <form
                onSubmit={event => {
                  event.preventDefault()
                  addTraining()
                }}
                className={`mb-6 grid gap-4 rounded-2xl border p-5 ${panelClass}`}
              >
                <label className="text-sm font-semibold">
                  Nom de l'entrenament
                  <input
                    value={title}
                    onChange={event => setTitle(event.target.value)}
                    required
                    placeholder="Ex. Treball de tècnica"
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                  />
                </label>

                <label className="text-sm font-semibold">
                  Esport
                  <select
                    value={sport}
                    onChange={event => setSport(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                  >
                    <option>Hoquei patins</option>
                    <option>Futbol</option>
                    <option>Bàsquet</option>
                    <option>Atletisme</option>
                    <option>Natació</option>
                    <option>Altres</option>
                  </select>
                </label>

                <label className="text-sm font-semibold">
                  Durada en minuts
                  <input
                    type="number"
                    min="5"
                    max="300"
                    value={duration}
                    onChange={event => setDuration(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
                  />
                </label>

                <button className="rounded-xl bg-blue-600 p-3 font-bold">
                  Guardar entrenament
                </button>
              </form>
            )}

            <div className="space-y-3">
              {trainings.length === 0 ? (
                <p className="text-slate-400">Encara no tens entrenaments.</p>
              ) : trainings.map(item => (
                <TrainingCard
                  key={item.id}
                  item={item}
                  onToggle={toggleTraining}
                  onDelete={deleteTraining}
                  darkMode={darkMode}
                />
              ))}
            </div>
          </section>
        )}

        {activeTab === 'Calendari' && (
          <section>
            <PageTitle title="Calendari" subtitle="Consulta les sessions registrades." />
            <div className={`rounded-2xl border p-5 ${panelClass}`}>
              <h3 className="mb-4 font-bold">Sessions programades</h3>
              {trainings.length === 0 ? (
                <p className="text-slate-400">No hi ha sessions registrades.</p>
              ) : trainings
                .slice()
                .sort((a, b) => a.date.localeCompare(b.date))
                .map(item => (
                  <div key={item.id} className="flex items-center justify-between border-b border-slate-700 py-4 last:border-0">
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-sm text-slate-400">{item.date} · {item.sport}</p>
                    </div>
                    <ChevronRight className="text-blue-400" />
                  </div>
                ))}
            </div>
          </section>
        )}

        {activeTab === 'Progrés' && (
          <section>
            <PageTitle title="El teu progrés" subtitle="Segueix l'evolució dels teus entrenaments." />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className={`rounded-2xl border p-6 ${panelClass}`}>
                <ChartNoAxesCombined className="text-blue-400" />
                <p className="mt-4 text-3xl font-black">{completed}</p>
                <p className="text-sm text-slate-400">Sessions completades</p>
              </div>
              <div className={`rounded-2xl border p-6 ${panelClass}`}>
                <Clock className="text-blue-400" />
                <p className="mt-4 text-3xl font-black">{totalMinutes}</p>
                <p className="text-sm text-slate-400">Minuts registrats</p>
              </div>
            </div>
            <p className="mt-5 text-sm text-slate-400">
              Les estadístiques s'actualitzen quan marques una sessió com a completada.
            </p>
          </section>
        )}

        {activeTab === 'Perfil' && (
          <section>
            <PageTitle title="Perfil" subtitle="Configura la teva experiència SportAI." />
            <div className={`space-y-4 rounded-2xl border p-6 ${panelClass}`}>
              <div className="flex items-center gap-3">
                <CircleUserRound className="text-blue-400" size={35} />
                <div>
                  <h3 className="font-bold">Perfil esportiu</h3>
                  <p className="text-sm text-slate-400">Configuració local inicial</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-700 pt-4">
                <span>Mode fosc</span>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="rounded-xl bg-blue-600 px-4 py-2"
                >
                  {darkMode ? 'Activat' : 'Desactivat'}
                </button>
              </div>
              <p className="text-xs leading-5 text-slate-400">
                Aquesta primera versió desa les dades al dispositiu. Encara no hi ha
                cap compte ni sincronització al núvol connectats.
              </p>
            </div>
          </section>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-slate-800 bg-[#0b1220]/95 px-2 py-2 backdrop-blur">
        <div className="mx-auto flex max-w-3xl justify-around">
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => setActiveTab(name)}
              className={`flex min-w-0 flex-col items-center gap-1 rounded-xl px-3 py-2 text-xs ${
                activeTab === name ? 'text-blue-400' : 'text-slate-400'
              }`}
            >
              <Icon size={21} />
              {name}
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}

function PageTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-7">
      <h2 className="text-3xl font-black">{title}</h2>
      <p className="mt-2 text-slate-400">{subtitle}</p>
    </div>
  )
}

function TrainingCard({
  item,
  onToggle,
  onDelete,
  darkMode,
}: {
  item: Training
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  darkMode: boolean
}) {
  return (
    <div className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${
      darkMode ? 'border-slate-700 bg-slate-900/70' : 'border-slate-200 bg-slate-50'
    }`}>
      <div className="min-w-0">
        <p className={`font-bold ${item.completed ? 'line-through opacity-60' : ''}`}>
          {item.title}
        </p>
        <p className="mt-1 text-xs text-slate-400">
          {item.sport} · {item.duration} min · {item.date}
        </p>
        <p className={`mt-2 text-xs ${item.completed ? 'text-green-400' : 'text-blue-400'}`}>
          {item.completed ? 'Completat' : 'Pendent'}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <button
          onClick={() => onToggle(item.id)}
          aria-label="Canviar estat"
          className="rounded-lg p-2 text-green-400 hover:bg-green-500/10"
        >
          <Check size={19} />
        </button>
        <button
          onClick={() => onDelete(item.id)}
          aria-label="Eliminar entrenament"
          className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"
        >
          <Trash2 size={19} />
        </button>
      </div>
    </div>
  )
}
