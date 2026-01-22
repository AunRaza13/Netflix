import { useState, useEffect } from "react";
import { BeatLoader } from "react-spinners";

function Netflix() {
  const [seriesData, setSeriesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const itemsPerPage = 20;

  useEffect(() => {
    fetch("https://api.tvmaze.com/shows")
      .then((res) => res.json())
      .then((data) => {
        setSeriesData(data);
        setLoading(false);
      })
      .catch((err) => console.log(err));
  }, []);

  if (loading) {
    return (
      <div className="loaderDiv">
        <BeatLoader color="#e50914" />
      </div>
    );
  }

  // SEARCH FILTER
  const filteredData = seriesData.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // PAGINATION AFTER SEARCH
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  return (
    <div className="main">
      <div className="header">
        <h1>NETFLIX</h1>
        <button>Sign up</button>
      </div>

      <div className="hero">
        <h1>
          Unlimited movies, TV <br /> shows, and more
        </h1>
        <h3>Starts at EUR 7.99. Cancel anytime.</h3>
        <p>
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        <div className="inputDiv">
          <input type="email" placeholder="Email address" />
          <button>Get Started</button>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="searchbar">
        <button class="icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            height="25px"
            width="25px"
          >
            <path
              stroke-linejoin="round"
              stroke-linecap="round"
              stroke-width="1.5"
              stroke="#fff"
              d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
            ></path>
            <path
              stroke-linejoin="round"
              stroke-linecap="round"
              stroke-width="1.5"
              stroke="#fff"
              d="M22 22L20 20"
            ></path>
          </svg>
        </button>
        <input
          type="text"
          className="input"
          placeholder="Search for series..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // reset page on search
          }}
        />
      </div>

      <div className="netflixContainer">
        {currentItems.length > 0 ? (
          currentItems.map((item) => <NetflixCard key={item.id} data={item} />)
        ) : (
          <p style={{ color: "#fff", textAlign: "center" }}>No results found</p>
        )}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage((p) => p - 1)}
            disabled={currentPage === 1}
            className="prev"
          >
            Prev
          </button>

          <span style={{ color: "#fff", margin: "0 10px" }}>
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((p) => p + 1)}
            disabled={currentPage === totalPages}
            className="next"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

function NetflixCard({ data }) {
  return (
    <div className="netflixCard">
      <img
        src={data.image?.medium || "https://via.placeholder.com/250x140"}
        alt={data.name}
      />
      <div >
      <h3>{data.name}</h3>
      <span>
        Rating:{" "}
        <span
          className={`rating ${
            data.rating?.average >= 8.5 ? "rating-more" : "rating-less"
          }`}
        >
          {data.rating?.average || "5"}
        </span>
      </span>
      <p
        dangerouslySetInnerHTML={{
          __html: data.summary
            ? data.summary.slice(0, 100) + "..."
            : "No description available",
        }}
      />
      <a href={data.url} target="_blank" rel="noopener noreferrer">
        <button>Watch Now</button>
      </a>
      </div>
    </div>
  );
}

export default Netflix;
