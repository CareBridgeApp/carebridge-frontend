import { useContext, useEffect, useState } from 'react';
import { FileText, Pill, CalendarDays, File } from 'lucide-react';
import SummaryCard from '../components/SummaryCard';
import ReportsList from './ReportsList';
import AppointmentInfo from './AppointmentsList';
import MedicinesList from './MedicinesList';
import RecordsList from './RecordsList';
import { AuthContext } from '../../../../context/AuthContext';
import {api} from '../../../../api/api';
import { getGreeting } from '../../../../utils/getGreeting';
import HealthTips from './HealthTips';
import LoadingSpinner from '../../../../components/LoadingSpinner';

const PatientOverview = () => {
  const { user } = useContext(AuthContext);

  const [overviewData, setOverviewData] = useState({
    appointments: [],
    medicines: [],
    medicalRecords: [],
    reports: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchOverviewData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get('/overview')
        if (isMounted) {
          setOverviewData({
            appointments: response.data?.appointments || [],
            medicines: response.data?.medicines || [],
            medicalRecords: response.data?.medicalRecords || [],
            reports: response.data?.reports || [],
          })
        } 
      } catch (err) {
        if (isMounted) {
          console.log(err)
          setError(err.response?.data?.message || 'Something went wrong, try again.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
    fetchOverviewData();

    return () => {
      isMounted = false;
    }

  }, [])
  return (

    <div className='h-full bg-bg'>
      <h2 className='text-xl sm:text-2xl font-bold text-text'>{getGreeting(user)}</h2>
      <span className='text-text-muted font-medium text-xs sm:text-base'>Here is your health overview...</span>
      <div className='m-2'>
        <HealthTips />
      </div>

      {loading && (
        <div className='flex items-center justify-center w-full py-12'>
          <LoadingSpinner />
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-3 my-3">
          <SummaryCard title="Upcoming Appointments" viewAllTo="/patient-dashboard/appointments" icon={CalendarDays}>
            <AppointmentInfo appointments={overviewData.appointments} />
          </SummaryCard>

          <SummaryCard title="Current Medicines" viewAllTo="/patient-dashboard/medicines" icon={Pill}>
            <MedicinesList medicines={overviewData.medicines} />
          </SummaryCard>

          <SummaryCard title="Recent Medical Records" viewAllTo="/patient-dashboard/medicalRecords" icon={FileText}>
            <RecordsList medicalRecords={overviewData.medicalRecords} />
          </SummaryCard>

          <SummaryCard title="Recent Reports" viewAllTo="/patient-dashboard/reports" icon={File}>
            <ReportsList reports={overviewData.reports} />
          </SummaryCard>
        </div>
      )}

    </div>
  )
}

export default PatientOverview
