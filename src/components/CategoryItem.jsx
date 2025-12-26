import {Link} from 'react-router-dom'

function CategoryItem(props) {
    const {
        // idCategory,
        strCategory,
        strCategoryThumb,
        strCategoryDescription,
    } = props


    return       <div className="card">
        <div className="card-image">
          <img alt={strCategory} src={strCategoryThumb}/>
        </div>
        <div className="card-content">
            <span className="card-title">{strCategory}</span>
            <p>{strCategoryDescription.slice(0, 30)}...</p>
        </div>
        <div className="card-action">
            <Link to={`/category/${strCategory}`} className="btn green darken-1">Watch category</Link>
        </div>
      </div>

}

export {
    CategoryItem
}