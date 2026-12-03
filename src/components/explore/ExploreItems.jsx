import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import CountdownTimer from "../UI/Counotdown";
import Skeleton from "../UI/Skeleton";

const ExploreItems = () => {
  const [data, setData] = useState([])
  const [sortBy, setSortBy] = useState("")
  const [visibleCount, setVisibleCount] = useState(8)
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    const fetchData = async () => {
      setLoading(true)
      try {
        const mainUrl = "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore"
        const newUrl= sortBy ? `${mainUrl}?filter=${sortBy}` : mainUrl
        const response = await axios.get(newUrl)
        setData(response.data)
        console.log(response.data)
      } catch (error) {
        console.error("Error fetching top sellers data:", error)
      } finally {
        setLoading(false);
      }
    }
    fetchData()
  }, [sortBy])

  return (
    <>
      <div>
        <select id="filter-items" value={sortBy} onChange={(e) => {
          setSortBy(e.target.value)
          setVisibleCount(8)
        }}>
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most Liked</option>
        </select>
      </div>
      {loading ? (
        Array.from({ length: 8 }, (_, index) => (
          <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12" key={index}>
            <div className="skeleton-card">
              <Skeleton width="100%" height="400px" borderRadius="10px" />
            </div>
          </div>
        ))
      ) : (
      data.slice(0, visibleCount).map((seller, index) => (
        <div
          key={index}
          className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
          style={{ display: "block", backgroundSize: "cover" }}
        >
          <div className="nft__item">
            <div className="author_list_pp">
              <Link
                to={`/author/${seller.authorId}`}
                data-bs-toggle="tooltip"
                data-bs-placement="top"
              >
                <img className="lazy" src={seller.authorImage} alt="" />
                <i className="fa fa-check"></i>
              </Link>
            </div>
            {seller.expiryDate ? (
                <div className="de_countdown">
                  <CountdownTimer item={seller} />
                </div>
              ) : null}
            <div className="nft__item_wrap">
              <div className="nft__item_extra">
                <div className="nft__item_buttons">
                  <button>Buy Now</button>
                  <div className="nft__item_share">
                    <h4>Share</h4>
                    <a href="" target="_blank" rel="noreferrer">
                      <i className="fa fa-facebook fa-lg"></i>
                    </a>
                    <a href="" target="_blank" rel="noreferrer">
                      <i className="fa fa-twitter fa-lg"></i>
                    </a>
                    <a href="">
                      <i className="fa fa-envelope fa-lg"></i>
                    </a>
                  </div>
                </div>
              </div>
              <Link to={`/item-details/${seller.nftId}`}>
                <img src={seller.nftImage} className="lazy nft__item_preview" alt="" /> 
              </Link>
            </div>
            <div className="nft__item_info">
              <Link to={`/item-details/${seller.nftId}`}>
                <h4>{seller.title}</h4>
              </Link>
              <div className="nft__item_price">{seller.price} ETH</div>
              <div className="nft__item_like">
                <i className="fa fa-heart"></i>
                <span>{seller.likes}</span>
              </div>
            </div>
          </div>
        </div>
        )))
      }
      {visibleCount < data.length && (
        <div className="col-md-12 text-center">
          <button type="button" id="loadmore" className="btn-main lead"
            onClick={() => setVisibleCount((prev) => prev + 4)}>
            Load more
          </button>
        </div>
      )}
    </>
  )
}

export default ExploreItems;
