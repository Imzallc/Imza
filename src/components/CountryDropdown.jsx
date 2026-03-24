import ReactFlagsSelect from "react-flags-select";

export default function CountryDropdown({ selected, onSelect }) {
  return (
    <div className="customselect">
      <ReactFlagsSelect
        selected={selected}
        onSelect={onSelect}
        searchable
        placeholder="Select country"
        className="react-flags-select"
      />
    </div>
  );
}
