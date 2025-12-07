import { useState } from "react";
function AddItemList() {
    const [items, setItems] = useState(["Apple", "Banana", "Mango"]);
  const [newItem, setNewItem] = useState("");

  const handleChange = (event) => {
    setNewItem(event.target.value);
  };

  const addItem = () => {
    if (newItem.trim() !== "") {
      setItems([...items, newItem]);
      setNewItem(""); // Clear input
    }
  };

  return (
    <div>
      <h2>My Fruit List</h2>
      <input 
        type="text" 
        value={newItem} 
        placeholder="Add new fruit" 
        onChange={handleChange} 
      />
      <button onClick={addItem}>Add</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default AddItemList;

