import './index.css'

const FilterGroup = props => {
  const {
    employmentTypesList,
    salaryRangesList,
    selectedCheckBox,
    updateSalary,
  } = props

  const renderTypesList = () =>
    employmentTypesList.map(each => (
      <li key={each.employmentTypeId}>
        <input
          type="checkbox"
          id={each.employmentTypeId}
          onChange={() => selectedCheckBox(each.employmentTypeId)}
        />
        <label htmlFor={each.employmentTypeId} className="checkbox-label">
          {each.label}
        </label>
      </li>
    ))

  const renderRangesList = () =>
    salaryRangesList.map(each => (
      <li key={each.salaryRangeId}>
        <input
          type="radio"
          id={each.salaryRangeId}
          name="salary"
          onChange={() => updateSalary(each.salaryRangeId)}
        />
        <label htmlFor={each.salaryRangeId} className="checkbox-label">
          {each.label}
        </label>
      </li>
    ))

  return (
    <div>
      <h1 className="category-heading">Type of Employment</h1>

      <ul className="categories-list">{renderTypesList()}</ul>

      <hr className="line" />

      <h1 className="category-heading">Salary Range</h1>

      <ul className="categories-list">{renderRangesList()}</ul>
    </div>
  )
}

export default FilterGroup
