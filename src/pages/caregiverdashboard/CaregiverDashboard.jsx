import './CaregiverDashboard.css'
import useFetch from '../../helpers/useFetch.js'

function CaregiverDashboard() {
    const {data, loading, error }= useFetch('/users/me')

    return (
        <>
            {loading && <p>Laden...</p>}
            {error && <p>Er ging iets mis.</p>}
            {data && <pre>{JSON.stringify(data, null, 2)}</pre>}

        </>
    )
}
export default CaregiverDashboard