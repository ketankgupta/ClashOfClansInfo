import React, { useState, useEffect } from 'react';
import { 
    getLocations, 
    getLeagues, 
    getLocationRankings, 
    getLeagueSeasons, 
    getLeagueSeasonRankings 
} from '../services/api';
import { Award, Search, Users, Trophy, ChevronLeft, MapPin } from 'lucide-react';

const Leaderboards = () => {
    const [type, setType] = useState('locations'); // 'locations' or 'leagues'
    const [items, setItems] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);
    
    // Rankings state
    const [rankingType, setRankingType] = useState('clans'); // 'clans' or 'players'
    const [rankings, setRankings] = useState([]);
    
    // Seasons state (for leagues)
    const [seasons, setSeasons] = useState([]);
    const [selectedSeason, setSelectedSeason] = useState('');
    
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setSelectedItem(null);
        setRankings([]);
        setSearchQuery('');
        fetchItems();
    }, [type]);

    useEffect(() => {
        if (selectedItem) {
            fetchRankings();
        }
    }, [rankingType, selectedSeason]);

    const fetchItems = async () => {
        setLoading(true);
        try {
            const res = type === 'locations' ? await getLocations() : await getLeagues();
            setItems(res.data.items || []);
        } catch (err) {
            console.error('Error fetching list:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleItemClick = async (item) => {
        setSelectedItem(item);
        setLoading(true);
        try {
            if (type === 'locations') {
                setSeasons([]);
                setSelectedSeason('');
                // Fetch location rankings directly
                const res = await getLocationRankings(item.id, rankingType);
                setRankings(res.data.items || []);
            } else {
                // Fetch seasons for selected league
                const seasonsRes = await getLeagueSeasons(item.id);
                const seasonList = seasonsRes.data.items || [];
                setSeasons(seasonList);
                
                if (seasonList.length > 0) {
                    const latestSeason = seasonList[0].id;
                    setSelectedSeason(latestSeason);
                    // rankings will be loaded by the useEffect hook watching selectedSeason
                } else {
                    setSelectedSeason('2026-05'); // fallback season
                }
            }
        } catch (err) {
            console.error('Error in selection:', err);
        } finally {
            setLoading(false);
        }
    };

    const fetchRankings = async () => {
        if (!selectedItem) return;
        setLoading(true);
        try {
            let res;
            if (type === 'locations') {
                res = await getLocationRankings(selectedItem.id, rankingType);
            } else {
                res = await getLeagueSeasonRankings(selectedItem.id, selectedSeason || '2026-05', rankingType);
            }
            setRankings(res.data.items || []);
        } catch (err) {
            console.error('Error loading rankings:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleBack = () => {
        setSelectedItem(null);
        setRankings([]);
        setSeasons([]);
        setSelectedSeason('');
    };

    const filteredItems = items.filter(item => 
        item.name && item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Get rank badge or style
    const renderRank = (rank) => {
        if (rank === 1) return <span className="rank-badge gold">1st</span>;
        if (rank === 2) return <span className="rank-badge silver">2nd</span>;
        if (rank === 3) return <span className="rank-badge bronze">3rd</span>;
        return <span className="rank-number">{rank}</span>;
    };

    return (
        <div className="card leaderboard-container">
            <div className="leaderboard-header">
                <h2>🏆 Clash Leaderboards</h2>
                <p className="subtitle">Explore global rankings of top clans and players across location, regions and leagues.</p>
            </div>

            {/* Segment Selector */}
            {!selectedItem && (
                <div className="segment-selector">
                    <button 
                        className={`segment-btn ${type === 'locations' ? 'active' : ''}`}
                        onClick={() => setType('locations')}
                    >
                        <MapPin size={18} /> Regions & Locations
                    </button>
                    <button 
                        className={`segment-btn ${type === 'leagues' ? 'active' : ''}`}
                        onClick={() => setType('leagues')}
                    >
                        <Award size={18} /> Leagues Basis
                    </button>
                </div>
            )}

            {/* Search filter for grid lists */}
            {!selectedItem && (
                <div className="search-bar-container">
                    <Search className="search-icon" size={18} />
                    <input 
                        type="text" 
                        placeholder={type === 'locations' ? "Search regions, countries or locations..." : "Search leagues..."}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                    />
                </div>
            )}

            {loading && !selectedItem && (
                <div className="loading-spinner-container">
                    <div className="spinner"></div>
                    <p>Loading {type}...</p>
                </div>
            )}

            {/* Main Selection Grid */}
            {!selectedItem && !loading && (
                <div className="leaderboard-grid">
                    {filteredItems.map(item => (
                        <div 
                            key={item.id} 
                            className="leaderboard-item-card" 
                            onClick={() => handleItemClick(item)}
                        >
                            {type === 'leagues' && item.iconUrls ? (
                                <img src={item.iconUrls.small || item.iconUrls.medium} alt={item.name} className="league-icon" />
                            ) : (
                                <div className="location-flag-placeholder">🌐</div>
                            )}
                            <h4>{item.name}</h4>
                            <span className="details-link">View Stats →</span>
                        </div>
                    ))}
                    {filteredItems.length === 0 && (
                        <div className="empty-results">
                            <p>No matches found for "{searchQuery}"</p>
                        </div>
                    )}
                </div>
            )}

            {/* Rankings Detail View */}
            {selectedItem && (
                <div className="rankings-view">
                    <div className="rankings-header-nav">
                        <button onClick={handleBack} className="back-btn">
                            <ChevronLeft size={16} /> Back to List
                        </button>
                        
                        <div className="view-title-block">
                            <h3>
                                {type === 'leagues' ? <Award className="inline-icon" /> : <MapPin className="inline-icon" />}
                                {selectedItem.name} Rankings
                            </h3>
                            {type === 'leagues' && seasons.length > 0 && (
                                <div className="season-selector-container">
                                    <label>Season: </label>
                                    <select 
                                        value={selectedSeason} 
                                        onChange={(e) => setSelectedSeason(e.target.value)}
                                        className="season-select"
                                    >
                                        {seasons.map(season => (
                                            <option key={season.id} value={season.id}>{season.id}</option>
                                        ))}
                                    </select>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Clans vs Players sub-toggles */}
                    <div className="ranking-sub-selector">
                        <button 
                            className={`sub-btn ${rankingType === 'clans' ? 'active' : ''}`}
                            onClick={() => setRankingType('clans')}
                        >
                            <Users size={16} /> Clans Ranking
                        </button>
                        <button 
                            className={`sub-btn ${rankingType === 'players' ? 'active' : ''}`}
                            onClick={() => setRankingType('players')}
                        >
                            <Trophy size={16} /> Top Players
                        </button>
                    </div>

                    {loading ? (
                        <div className="loading-spinner-container">
                            <div className="spinner"></div>
                            <p>Fetching rankings...</p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="clash-table">
                                <thead>
                                    <tr>
                                        <th style={{ width: '80px' }}>Rank</th>
                                        <th>Name</th>
                                        <th>Tag</th>
                                        {rankingType === 'clans' ? (
                                            <>
                                                <th>Level</th>
                                                <th>Members</th>
                                                <th style={{ textAlign: 'right' }}>Clan Points</th>
                                            </>
                                        ) : (
                                            <>
                                                <th>Town Hall</th>
                                                <th>EXP Level</th>
                                                <th style={{ textAlign: 'right' }}>Trophies</th>
                                            </>
                                        )}
                                    </tr>
                                </thead>
                                <tbody>
                                    {rankings.map(rank => (
                                        <tr key={rank.tag} className="table-row-hover">
                                            <td>{renderRank(rank.rank)}</td>
                                            <td className="row-title">
                                                {rankingType === 'clans' && rank.badgeUrls && (
                                                    <img src={rank.badgeUrls.small} alt="" className="row-badge" />
                                                )}
                                                {rankingType === 'players' && rank.clan && rank.clan.badgeUrls && (
                                                    <img src={rank.clan.badgeUrls.small} alt="" className="row-badge" />
                                                )}
                                                <div>
                                                    <div className="main-name">{rank.name}</div>
                                                    {rankingType === 'players' && rank.clan && (
                                                        <span className="sub-clan-name">{rank.clan.name}</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="tag-column">{rank.tag}</td>
                                            {rankingType === 'clans' ? (
                                                <>
                                                    <td><span className="lvl-badge">Lvl {rank.clanLevel}</span></td>
                                                    <td>{rank.members}/50</td>
                                                    <td className="score-column points" style={{ textAlign: 'right' }}>
                                                        🛡️ {rank.clanPoints.toLocaleString()}
                                                    </td>
                                                </>
                                            ) : (
                                                <>
                                                    <td>🏢 TH {rank.townHallLevel}</td>
                                                    <td>⭐ {rank.expLevel}</td>
                                                    <td className="score-column trophies" style={{ textAlign: 'right' }}>
                                                        🏆 {rank.trophies.toLocaleString()}
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    ))}
                                    {rankings.length === 0 && (
                                        <tr>
                                            <td colSpan={rankingType === 'clans' ? 6 : 6} style={{ textAlign: 'center', padding: '2rem' }}>
                                                No rankings available for this selection.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Leaderboards;
