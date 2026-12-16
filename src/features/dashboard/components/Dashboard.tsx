import Widget from './Widget'
import OverallOccupancyChart from './OverallOccupancyChart'
import Demographics from './Demographics'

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