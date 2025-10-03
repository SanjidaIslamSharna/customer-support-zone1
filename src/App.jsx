import { useState, useCallback, useMemo } from 'react'
import './App.css'
import Navbar from './components/Layout/Navbar'
import Banner from './components/Layout/Banner'
import TicketCard from './components/Card/TicketCard'
import InProgressCard from './components/Card/InProgressCard'
import ResolvedCard from './components/Card/ResolvedItem'
import TICKET_DATA from './data/Tickets'
import Toast from './components/Toast'
import Footer from './components/Layout/Footer'

function App() {
  const [customerTickets, setCustomerTickets] = useState(TICKET_DATA)
  const [toast, setToast] = useState({ message: '', type: '' })

  const closeToast = useCallback(() => {
    setToast({ message: '', type: '' })
  }, [])

  const handleTicketStatusChange = useCallback((id, newStatus) => {
    setCustomerTickets(prevTickets => {
      const updatedTickets = prevTickets.map(ticket =>
        ticket.id === id ? { ...ticket, status: newStatus } : ticket
      )

      const ticketTitle = prevTickets.find(t => t.id === id)?.title || 'Ticket'

      let message = ''
      if (newStatus === 'inProgress') {
        message = `Ticket "${ticketTitle}" has been marked as In Progress.`
      } else if (newStatus === 'resolved') {
        message = `Resolved! "${ticketTitle}" has been marked as Resolved.`
      }

      setToast({ message, type: 'success' })
      setTimeout(closeToast, 3000)

      return updatedTickets
    })
  }, [closeToast])

  const handleOpenToInProgress = useCallback(
    (id) => handleTicketStatusChange(id, 'inProgress'),
    [handleTicketStatusChange]
  )

  const handleInProgressToResolved = useCallback(
    (id) => handleTicketStatusChange(id, 'resolved'),
    [handleTicketStatusChange]
  )

  const { openTickets, inProgressTickets, resolvedTickets } = useMemo(() => {
    const open = customerTickets.filter(t => t.status === 'open')
    const inProgress = customerTickets.filter(t => t.status === 'inProgress')
    const resolved = customerTickets.filter(t => t.status === 'resolved')
    return { openTickets: open, inProgressTickets: inProgress, resolvedTickets: resolved }
  }, [customerTickets])

  const inProgressCount = inProgressTickets.length
  const resolvedCount = resolvedTickets.length

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans">
      <Navbar />
      <main className="container mx-auto flex flex-col gap-20 pt-10 md:pb-10">
        <Banner inProgressCount={inProgressCount} resolvedCount={resolvedCount} />

        <section className="flex flex-col md:flex-row gap-8 px-4 md:px-0">
          {/* Open Tickets */}
          <div className="w-full md:w-3/4">
            <h2 className="text-3xl font-semibold text-[#34485A] mb-3">Customer Tickets</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {customerTickets.map(ticket => (
                <TicketCard key={ticket.id} ticket={ticket} onCardClick={handleOpenToInProgress} />
              ))}
              {customerTickets.length === 0 && (
                <p className="text-gray-500 col-span-2 text-center mt-8">
                  All open tickets have been assigned!
                </p>
              )}
            </div>
          </div>

          {/* In Progress & Resolved */}
          <div className="w-full md:w-1/4 flex flex-col gap-10">
            {/* In Progress */}
            <div className="flex flex-col">
              <h2 className="text-3xl font-semibold text-[#34485A] mb-3">In Progress</h2>
              <div className="flex flex-col gap-4" id="inProgressItems">
                {inProgressTickets.length > 0 ? (
                  inProgressTickets.map(ticket => (
                    <InProgressCard key={ticket.id} ticket={ticket} onComplete={handleInProgressToResolved} />
                  ))
                ) : (
                  <p className="text-gray-500 col-span-2 text-center mt-8">
                    All in progress tickets have been completed!
                  </p>
                )}
              </div>
            </div>

            {/* Resolved */}
            <div className="flex flex-col">
              <h2 className="text-3xl font-semibold text-[#34485A] mb-3">Resolved Task</h2>
              <div className="flex flex-col gap-4" id="resolvedItems">
                {resolvedTickets.length > 0 ? (
                  resolvedTickets.map(ticket => (
                    <ResolvedCard key={ticket.id} ticket={ticket} />
                  ))
                ) : (
                  <p className="text-gray-500 col-span-2 text-center mt-8">
                    There is no resolved task
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Toast message={toast.message} type={toast.type} onClose={closeToast} />

      <Footer />
    </div>
  )
}

export default App
