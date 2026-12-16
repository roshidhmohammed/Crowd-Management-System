import Widget from './Widget'
import OverallOccupancyChart from './OverallOccupancyChart'
import Demographics from './Demographics'
import { accessToken } from '../../auth/services/authToken'

const Dashboard = () => {
  return (
    <>
      <Widget />
      <OverallOccupancyChart />
      <Demographics />
    </>
  )
}

export default Dashboard