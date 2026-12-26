import { useState } from 'react';
import stateCity from '../../../../data/statesAndCities.json';
import { specializationList } from '../../../../data/doctorOptions';
import { Search } from 'lucide-react';
import DoctorCard from './DoctorCard';
import { api } from '../../../../api/api'
import LoadingSpinner from '../../../../components/LoadingSpinner';
const FindDoctors = () => {
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      console.log(doctorName);
      const name=doctorName;
      const response = await api.post('/doctor/search', { name, state, city, specialization });
      setDoctors(response.data || []);
    } catch (err) {
      if (err.response) {
        setError(err.response.data?.message || 'Server error while searching.');
      } else if (err.request) {
        setError('Unable to reach the server. Check your connection or try again.');
      } else {
        setError('Something went wrong. Please try again.');
      }
      setDoctors([]);
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className='h-full w-full bg-bg'>
      <h2 className='text-xl sm:text-2xl font-bold text-text'>Find Doctors</h2>
      <span className='text-text-muted font-medium text-xs sm:text-base'>Search and book appointments with healthcare providers</span>
      <form onSubmit={handleSearchSubmit} className='w-full mt-4 flex flex-col gap-4'>
        <div className='flex items-center w-full border-2 border-border rounded-2xl overflow-hidden bg-bg focus-within:border-primary transition-colors'>
          <input
            className='w-full px-4 py-2.5 bg-transparent text-sm text-text outline-none placeholder:text-text-muted'
            type="text"
            placeholder='Search doctor name...'
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
          />
          <button
            type="submit"
            className='px-4 py-2.5 bg-primary text-white hover:opacity-90 flex items-center justify-center shrink-0 transition-opacity'
          >
            <Search className='h-5 w-5' />
          </button>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-3 gap-3 w-full'>

          <select
            className='w-full px-3 py-2.5 border-2 rounded-2xl border-border outline-none bg-bg text-sm text-text font-medium truncate focus:border-primary'
            value={state}
            id='state'
            onChange={(e) => {
              setState(e.target.value);
              setCity('');
            }}
          >
            <option value="">Select State</option>
            {Object.keys(stateCity).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select
            className='w-full px-3 py-2.5 border-2 rounded-2xl border-border outline-none bg-bg text-sm text-text font-medium truncate disabled:opacity-50 focus:border-primary'
            id="city"
            disabled={!state}
            onChange={(e) => setCity(e.target.value)}
            value={city}
          >
            <option value="">Select City</option>
            {state && stateCity[state]?.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            className='w-full px-3 py-2.5 border-2 rounded-2xl border-border outline-none bg-bg text-sm text-text font-medium truncate focus:border-primary'
            id="specialization"
            onChange={(e) => setSpecialization(e.target.value)}
            value={specialization}
          >
            <option value="">Select Specialization</option>
            {specializationList.map((spec) => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>
        </div>
      </form>
      {loading && (
        <div className="flex justify-center items-center py-12 w-full">
          <LoadingSpinner />
        </div>
      )}
      {error && (
        <div className="mt-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}
      {!loading && !error && doctors.length > 0 && (
        <DoctorCard doctors={doctors} />
      )}
    </div>
  )

}

export default FindDoctors
