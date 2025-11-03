import axios from 'axios';
import React, { useEffect, useState } from 'react'
import ReactPaginate from 'react-paginate';

export const Pagination = () => {
  const [state, setState] = useState([])
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const getTotal = (async () => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/photos")
    // console.log(res);
    // console.log(res.data.length);
    setTotal(res.data.length / 4)


  })

  const getAllrecord = (async () => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/photos?_page=" + page + "&_limit=4")
    setState(res.data)
  })  

    const handlePageClick=(data)=>{
        // console.log(data);
          setPage(data.selected + 1);      
      }


  useEffect(() => {
    getTotal();
    getAllrecord();
  }, [page])
  return (
    <div className="container">
      <div className="row">
        <div className="col-md-12">
          <div className="my_title">
            Latest Card data
          </div>
        </div>
      </div>
      <div className="row">
        {
          state.map((v, i) =>
            <div className="col-md-3">
              <div className="card m-2" style={{ width: "100%" }}>
                <img src={v.url} className="card-img-top" alt="..." style={{ height: "100px" }} />
                <div className="card-body">
                  <h5 className="card-title">{v.id}</h5>
                  <h5 className="card-title" style={{ fontSize: "14px" }}>{v.title.substring(0, 50)}</h5>
                  <p className="card-text">
                    Some quick example text to build on the card title and make up the bulk of
                    the card’s content.
                  </p>
                  <a href="#" className="btn btn-primary">
                    Go somewhere
                  </a>
                </div>
              </div>

            </div>
          )
        }
      </div>
      <ReactPaginate
        previousLabel={'Previous'}
        nextLabel={'Next'}
        breakLabel={'...'}
        pageCount={total}
        marginPagesDisplayed={3}
        pageRangeDisplayed={6}
        onPageChange={handlePageClick}
        containerClassName={'pagination'}
        pageClassName={'page-item'}
        pageLinkClassName={'page-link'}
        previousClassName={'page-item'}
        previousLinkClassName={'page-link'}
        nextClassName={'page-item'}
        nextLinkClassName={'page-link'}
        breakClassName={'page-item'}
        breakLinkClassName={'page-link'}
        activeClassName={'active'}
      />
    </div>
  )
}
