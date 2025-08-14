import {Component} from 'react'
import './index.css'

const countryAndCapitalsList = [
  {
    id: 'NEW_DELHI',
    capitalDisplayText: 'New Delhi',
    country: 'India',
  },
  {
    id: 'LONDON',
    capitalDisplayText: 'London',
    country: 'United Kingdom',
  },
  {
    id: 'PARIS',
    capitalDisplayText: 'Paris',
    country: 'France',
  },
  {
    id: 'KATHMANDU',
    capitalDisplayText: 'Kathmandu',
    country: 'Nepal',
  },
  {
    id: 'HELSINKI',
    capitalDisplayText: 'Helsinki',
    country: 'Finland',
  },
]

// Write your code here
class Capitals extends Component {
  state = {countryName: countryAndCapitalsList[0].id}

  onChangeCapital = event => {
    this.setState({countryName: event.target.value})
  }

  getCountyName = () => {
    const {countryName} = this.state
    const activeCapital = countryAndCapitalsList.find(
      eachCapital => eachCapital.id === countryName,
    )
    return activeCapital.country
  }

  render() {
    const {countryName} = this.state
    const country = this.getCountyName(countryName)

    return (
      <div className="app-container">
        <div className="main-container">
          <div className="inner-container">
            <h1 className="heading">Countries And Capitals</h1>
            <div className="capital">
              <select
                name="capital"
                id="capital"
                onChange={this.onChangeCapital}
              >
                {countryAndCapitalsList.map(eachCounty => (
                  <option key={eachCounty.id} value={eachCounty.id}>
                    {eachCounty.capitalDisplayText}
                  </option>
                ))}
              </select>
              <label htmlFor="capital" className="left">
                is capital of which country?
              </label>
            </div>
            <h2 className="result">{country}</h2>
          </div>
        </div>
      </div>
    )
  }
}
export default Capitals
