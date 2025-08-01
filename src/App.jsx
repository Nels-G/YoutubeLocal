import { useRef, useState, useEffect } from "react";
import { FiUpload, FiX, FiMinimize, FiMaximize, FiChevronLeft, FiChevronRight, FiPlay, FiPause, FiVideo, FiSearch } from "react-icons/fi";

function App() {
  const [videos, setVideos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [savedTime, setSavedTime] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  const videoRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleUpload = (e) => {
    const files = Array.from(e.target.files).filter(file => file.type.startsWith("video/"));
    const videoData = files.map(file => ({
      name: file.name,
      url: URL.createObjectURL(file),
      file,
    }));
    setVideos(videoData);
  };

  const handleSelect = (index) => {
    setCurrentIndex(index);
    setIsMinimized(false);
    setSavedTime(0);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play();
        setIsPlaying(true);
      }
    }, 100);
  };

  const closePlayer = () => {
    if (videoRef.current) videoRef.current.pause();
    setCurrentIndex(null);
    setIsMinimized(false);
    setIsPlaying(false);
    setSavedTime(0);
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setSavedTime(0);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play();
          setIsPlaying(true);
        }
      }, 100);
    }
  };

  const handleNext = () => {
    if (currentIndex < videos.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSavedTime(0);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play();
          setIsPlaying(true);
        }
      }, 100);
    }
  };

  const toggleMinimize = () => {
    if (videoRef.current) setSavedTime(videoRef.current.currentTime);
    setIsMinimized(true);
  };

  const restorePlayer = () => {
    setIsMinimized(false);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = savedTime;
        if (isPlaying) videoRef.current.play();
      }
    }, 100);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(currentProgress);
      if (!isMinimized) setSavedTime(videoRef.current.currentTime);
    }
  };

  const togglePlayPause = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const filteredVideos = videos.filter(video =>
    video.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.titleSection}>
            <FiVideo style={styles.titleIcon} />
            <h1 style={styles.title}>Mes vidéos téléchargées</h1>
          </div>
          
          <div style={styles.searchContainer}>
            <div style={styles.searchBox}>
              <FiSearch style={styles.searchIcon} />
              <input
                type="text"
                placeholder="Rechercher dans mes vidéos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={styles.searchInput}
              />
            </div>
          </div>

          <label style={styles.uploadButton}>
            <FiUpload style={styles.uploadIcon} />
            Télécharger des vidéos
            <input
              type="file"
              multiple
              webkitdirectory="true"
              directory=""
              onChange={handleUpload}
              style={{ display: "none" }}
            />
          </label>
        </div>
      </header>

      <main style={styles.mainContent}>
        <div style={styles.gallery}>
          {filteredVideos.map((video, i) => {
            const originalIndex = videos.findIndex(v => v.url === video.url);
            return (
              <div key={originalIndex} style={styles.card} onClick={() => handleSelect(originalIndex)}>
                <div style={styles.thumbnailContainer}>
                  <video
                    src={video.url}
                    style={styles.thumbnail}
                    muted
                    preload="metadata"
                  />
                  <div style={styles.playOverlay}>
                    <FiPlay size={24} />
                  </div>
                </div>
                <div style={styles.videoInfo}>
                  <p style={styles.videoName}>{video.name}</p>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {currentIndex !== null && (
        <div style={isMinimized ? styles.floatingPlayer : styles.modal}>
          {!isMinimized ? (
            <div style={styles.modalContent}>
              <div style={styles.modalHeader}>
                <h2 style={styles.videoTitle}>{videos[currentIndex].name}</h2>
                <button onClick={closePlayer} style={styles.closeButton}>
                  <FiX size={20} />
                </button>
              </div>
              <video
                ref={videoRef}
                src={videos[currentIndex].url}
                controls
                autoPlay
                style={styles.videoPlayer}
                onTimeUpdate={handleTimeUpdate}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onLoadedData={() => {
                  if (videoRef.current && savedTime > 0) {
                    videoRef.current.currentTime = savedTime;
                  }
                }}
              />
              <div style={styles.controls}>
                <button 
                  onClick={handlePrev} 
                  disabled={currentIndex === 0}
                  style={styles.controlButton}
                >
                  <FiChevronLeft size={18} />
                  Précédent
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentIndex === videos.length - 1}
                  style={styles.controlButton}
                >
                  Suivant
                  <FiChevronRight size={18} />
                </button>
                <button 
                  onClick={toggleMinimize} 
                  style={styles.controlButton}
                >
                  <FiMinimize size={18} />
                  Réduire
                </button>
              </div>
            </div>
          ) : (
            <div style={styles.miniPlayerContainer}>
              <div style={styles.miniPlayer} onClick={restorePlayer}>
                <video
                  ref={videoRef}
                  src={videos[currentIndex].url}
                  autoPlay={isPlaying}
                  muted={false}
                  controls={false}
                  style={styles.miniVideo}
                />
                <div style={styles.miniControls}>
                  <button 
                    onClick={togglePlayPause}
                    style={styles.miniControlButton}
                  >
                    {isPlaying ? <FiPause size={14} /> : <FiPlay size={14} />}
                  </button>
                  <div style={styles.miniProgressBarContainer}>
                    <div style={{...styles.miniProgressBar, width: `${progress}%`}} />
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      restorePlayer();
                    }}
                    style={styles.miniControlButton}
                  >
                    <FiMaximize size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'Roboto', sans-serif",
    backgroundColor: "#0f0f0f",
    minHeight: "100vh",
    color: "#fff",
    margin: 0,
    padding: 0,
    width: "100vw",
    overflowX: "hidden",
    border: "none",
    outline: "none"
  },
  header: {
    backgroundColor: "#212121",
    padding: "16px 24px",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    display: "flex",
    justifyContent: "center",
    borderBottom: "1px solid #3d3d3d"
  },
  headerContent: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    maxWidth: "1400px",
    gap: "16px"
  },
  titleSection: {
    display: "flex",
    alignItems: "center",
    minWidth: "250px"
  },
  title: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "400"
  },
  titleIcon: {
    marginRight: "12px",
    color: "#ff0000"
  },
  searchContainer: {
    flex: 1,
    maxWidth: "600px",
    minWidth: "200px",
    margin: "0 20px"
  },
  searchBox: {
    position: "relative",
    width: "100%"
  },
  searchIcon: {
    position: "absolute",
    left: "16px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#aaa"
  },
  searchInput: {
    width: "100%",
    padding: "10px 16px 10px 48px",
    backgroundColor: "#121212",
    border: "1px solid #3d3d3d",
    borderRadius: "20px",
    color: "#fff",
    fontSize: "14px",
    outline: "none"
  },
  uploadButton: {
    backgroundColor: "#cc0000",
    color: "white",
    padding: "10px 16px",
    borderRadius: "2px",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    fontSize: "14px",
    fontWeight: "500",
    border: "none",
    minWidth: "200px",
    justifyContent: "center"
  },
  uploadIcon: {
    marginRight: "8px"
  },
  mainContent: {
    paddingTop: "160px",
    paddingLeft: "24px",
    paddingRight: "24px",
    paddingBottom: "24px"
  },
  gallery: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
    gap: "16px"
  },
  card: {
    backgroundColor: "transparent",
    cursor: "pointer",
    transition: "transform 0.1s ease"
  },
  thumbnailContainer: {
    position: "relative",
    backgroundColor: "#272727",
    borderRadius: "12px",
    overflow: "hidden",
    aspectRatio: "16/9"
  },
  thumbnail: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    backgroundColor: "#000"
  },
  playOverlay: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    backgroundColor: "rgba(0,0,0,0.8)",
    borderRadius: "50%",
    padding: "12px",
    color: "#fff",
    opacity: 0,
    transition: "opacity 0.2s ease",
    pointerEvents: "none"
  },
  videoInfo: {
    padding: "12px 0"
  },
  videoName: {
    margin: 0,
    fontSize: "14px",
    fontWeight: "500",
    lineHeight: "1.4",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden"
  },
  modal: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.9)",
    zIndex: 1000,
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  modalContent: {
    backgroundColor: "#212121",
    maxWidth: "90%",
    width: "1280px",
    maxHeight: "90%",
    overflow: "hidden"
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 24px",
    borderBottom: "1px solid #3d3d3d"
  },
  videoTitle: {
    color: "#fff",
    fontSize: "18px",
    fontWeight: "400",
    margin: 0,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "90%"
  },
  closeButton: {
    background: "none",
    border: "none",
    color: "#aaa",
    cursor: "pointer",
    padding: "8px",
    borderRadius: "2px"
  },
  videoPlayer: {
    width: "100%",
    height: "auto",
    maxHeight: "70vh",
    backgroundColor: "#000"
  },
  controls: {
    padding: "16px 24px",
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    flexWrap: "wrap"
  },
  controlButton: {
    backgroundColor: "#3d3d3d",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "2px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
    fontWeight: "500"
  },
  floatingPlayer: {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    zIndex: 1000
  },
  miniPlayerContainer: {
    position: "relative"
  },
  miniPlayer: {
    backgroundColor: "#000",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.6)",
    cursor: "pointer",
    overflow: "hidden",
    width: "320px"
  },
  miniVideo: {
    width: "100%",
    height: "auto",
    display: "block"
  },
  miniControls: {
    display: "flex",
    alignItems: "center",
    padding: "8px 12px",
    backgroundColor: "rgba(33,33,33,0.95)"
  },
  miniControlButton: {
    background: "none",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    padding: "4px",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "2px"
  },
  miniProgressBarContainer: {
    flex: 1,
    height: "3px",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: "1.5px",
    margin: "0 12px",
    overflow: "hidden"
  },
  miniProgressBar: {
    height: "100%",
    backgroundColor: "#ff0000",
    transition: "width 0.1s ease"
  }
};

export default App;

