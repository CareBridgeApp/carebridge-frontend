import { Phone, MapPin, Building2 } from 'lucide-react';
import defaultAvatar from '../../../../components/default-avatar.png'
const DoctorCard = ({ doctors }) => {
  return(
  <div className='flex flex-col gap-4 mt-4'>
    {doctors.map((doctor) => {
      return (
        <div 
        key={doctor.id}
        className="w-full border border-border rounded-xl bg-surface p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex gap-3 min-w-0 flex-1">
            <img
              className="h-14 w-14 rounded-full object-cover border-2 border-border shrink-0"
              src={doctor.profilePictureUrl || defaultAvatar}
              alt=""
            />

            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-semibold text-text truncate">
                  {doctor.name}
                </h3>
                <span className="text-xs font-medium bg-primary/10 text-primary px-2.5 py-0.5 rounded-full whitespace-nowrap">
                  {doctor.specialization}
                </span>
              </div>

              <div className="mt-1 flex flex-col gap-1 text-text-muted text-xs font-medium min-w-0">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{doctor.phone}</span>
                </div>
                <div className="flex items-center gap-1.5 min-w-0">
                  <Building2 className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{doctor.hospital}</span>
                </div>
                <div className="flex items-center gap-1.5 min-w-0">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{doctor.state}, {doctor.city}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex sm:flex-col gap-2 w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/50 justify-end">
            <button className="bg-primary text-white px-4 py-2 rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity flex-1 sm:flex-none text-center">
              Book Appointment
            </button>
            <button className="text-primary text-xs font-semibold hover:underline flex-1 sm:flex-none text-center py-1">
              View Profile
            </button>
          </div>
        </div>
      );
    })}
  </div>
  )
};

export default DoctorCard;