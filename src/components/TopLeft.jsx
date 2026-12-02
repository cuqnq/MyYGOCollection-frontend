import './TopLeft.css';
import SearchBar from './ui_tools/SearchBar';
import MenuIcon from '../assets/HABAKIRI_SoTa.png';
import Button from './ui_tools/Button';
import AddCardFeature from './AddCardFeature';

function TopLeft({ searchText, onSearchTextChange }) {
  return (
    <div className="top-left">
      <img className="top-left-logo" src={MenuIcon} alt="Habakiri was here." />


      {/*Might consider seperating the AddCard button in the future.*/}
      <div className="top-left-controls">
        <Button
          label="Decks"
          onClick={() => alert("Deck feature will be coming soon in the future!")}
        />

        <Button
          label="Filter"
          color="var(--dusk-blue)"
        />

        <SearchBar
          searchText={searchText}
          onSearchTextChange={onSearchTextChange} />


        <AddCardFeature />
      </div>
    </div>
  );
}

export default TopLeft;


