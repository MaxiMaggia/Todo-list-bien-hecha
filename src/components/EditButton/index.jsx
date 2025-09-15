const EditButton = ({ callBack, className }) => {
  return (
    <button className={className} onClick={callBack}>
      ✏️
    </button>
  )
}

export default EditButton
