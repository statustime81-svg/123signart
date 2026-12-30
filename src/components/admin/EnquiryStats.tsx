import {
  ClipboardList,
  Inbox,
  PhoneCall,
  CheckCircle2,
} from 'lucide-react'

import type { Enquiry } from '../../types/enquiry'

interface EnquiryStatsProps {
  enquiries: Enquiry[]
}

function EnquiryStats({ enquiries }: EnquiryStatsProps) {
  const stats = [
    {
      title: 'Total Enquiries',
      value: enquiries.length,
      icon: ClipboardList,
      color: 'text-[#0D273E]',
      bg: 'bg-[#0D273E]/10',
    },
    {
      title: 'New Enquiries',
      value: enquiries.filter((item) => item.status === 'new').length,
      icon: Inbox,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      title: 'Contacted',
      value: enquiries.filter((item) => item.status === 'contacted').length,
      icon: PhoneCall,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
    {
      title: 'Completed',
      value: enquiries.filter((item) => item.status === 'completed').length,
      icon: CheckCircle2,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

      {stats.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.title}
            className="bg-white p-6 border border-gray-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >

            <div className="flex items-center justify-between">

              <p className="text-gray-500 text-sm font-medium">
                {item.title}
              </p>

              <div className={`w-11 h-11 flex items-center justify-center ${item.bg} ${item.color}`}>
                <Icon size={21} />
              </div>

            </div>

            <h3 className="text-[#0D273E] text-3xl font-black mt-5">
              {item.value}
            </h3>

          </div>
        )
      })}

    </div>
  )
}

export default EnquiryStats