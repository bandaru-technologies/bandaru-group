'use client'

// interface ToggleSwitchProps {
type Props = {
  isLinkFarmVisible: boolean;
  setLinkFarmVisible: (visible: boolean) => void;
}

export default function ToggleSwitch({isLinkFarmVisible, setLinkFarmVisible}:Props) {

  const handleToggleChange = (event: any) => {
    // event.target.checked => true or false
    console.log('this is event.target.checked value :::::: ', event.target.checked);
    setLinkFarmVisible(event.target.checked);
  };

    return (
        <div className="toggleWrapper">
            <p className="toggleMsg">Toggle Link Farm </p>
            <label className="switch">
                <input type="checkbox"
                    checked={isLinkFarmVisible} 
                    // onChange={handleToggleChange}
                    onChange={(e) => setLinkFarmVisible(e.target.checked)} 
                />
                <span className="slider"></span>
            </label>
        </div>
    );
};