import { Card, CardContent } from "@/components/ui/card";
import { Calendar, DollarSign, UserX, ClipboardX } from "lucide-react";

export function ProblemSectionHealthcare() {
  const problems = [
    {
      icon: ClipboardX,
      title: "Unfinished Treatments",
      description: "Patients start treatment plans but never complete them. That's revenue sitting on the table.",
      stat: "Average clinic loses $150,000/year in incomplete treatments",
      color: "text-red-500",
      bgColor: "bg-red-50"
    },
    {
      icon: Calendar,
      title: "Unscheduled Appointments",
      description: "Patients leave without booking their next visit. Most never come back on their own.",
      stat: "43% of patients don't schedule follow-ups",
      color: "text-orange-500",
      bgColor: "bg-orange-50"
    },
    {
      icon: UserX,
      title: "No-Shows",
      description: "Empty chairs cost you money. Every no-show is lost revenue you can't recover.",
      stat: "No-shows cost practices $200+ per missed appointment",
      color: "text-purple-500",
      bgColor: "bg-purple-50"
    },
    {
      icon: DollarSign,
      title: "No Sales Focus",
      description: "Clinics focus on care, not sales. But without sales, there's no business to run.",
      stat: "Most clinics have zero dedicated sales follow-up",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50"
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            Your Clinic Is Sitting on a Gold Mine
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Most healthcare practices lose $200,000+ per year from missed opportunities they don't even know about
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {problems.map((problem, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-none">
              <CardContent className="p-6 sm:p-8 text-center">
                <div className={`w-16 h-16 ${problem.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6`}>
                  <problem.icon className={`w-8 h-8 ${problem.color}`} />
                </div>
                <h3 className="font-bold text-lg sm:text-xl text-gray-900 mb-3 sm:mb-4">
                  {problem.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed">
                  {problem.description}
                </p>
                <div className={`text-xs sm:text-sm font-semibold ${problem.color} bg-white px-3 py-2 rounded-full inline-block`}>
                  {problem.stat}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
