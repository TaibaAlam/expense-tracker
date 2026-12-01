export const categories = [
  { id: 1, label: "All" },
  { id: 2, label: "Food" },
  { id: 3, label: "Fashion" },
  { id: 4, label: "Education" },
  { id: 5, label: "Travelling" },
  { id: 6, label: "Shopping" },
  { id: 7, label: "Entertainment" },
];

export const categoryOptions = [
  { value: 'Food', label: 'Food' },
  { value: 'Shopping', label: 'Shopping' },
  { value: 'Entertainment', label: 'Entertainment' },
  { value: 'Fashion', label: 'Fashion' },
  { value: 'Travelling', label: 'Travelling' },
  { value: 'Education', label: 'Education' },
];


export const category = () => {
    return [
        { name: "Food", amount: 0 },
        { name: "Travelling", amount: 0 },
        { name: "Entertainment", amount: 0 },
        { name: "Shopping", amount: 0 },
        { name: "Education", amount: 0 },
        { name: "Fashion", amount: 0 }
    ];
};