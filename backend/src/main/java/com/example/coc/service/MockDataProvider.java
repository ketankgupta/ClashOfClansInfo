package com.example.coc.service;

import java.util.*;

public class MockDataProvider {

    public static Map<String, Object> getMockLocations() {
        Map<String, Object> response = new HashMap<>();
        List<Map<String, Object>> items = new ArrayList<>();

        items.add(createLocation(32000006, "International", false, "INT"));
        items.add(createLocation(32000107, "India", true, "IN"));
        items.add(createLocation(32000254, "United States", true, "US"));
        items.add(createLocation(32000253, "United Kingdom", true, "GB"));
        items.add(createLocation(32000044, "Canada", true, "CA"));
        items.add(createLocation(32000094, "Germany", true, "DE"));
        items.add(createLocation(32000080, "France", true, "FR"));
        items.add(createLocation(32000124, "Japan", true, "JP"));
        items.add(createLocation(32000038, "Brazil", true, "BR"));
        items.add(createLocation(32000012, "Australia", true, "AU"));

        response.put("items", items);
        return response;
    }

    public static Map<String, Object> getMockLocation(String locationId) {
        int id = Integer.parseInt(locationId);
        Map<String, Object> mockLocations = getMockLocations();
        List<Map<String, Object>> items = (List<Map<String, Object>>) mockLocations.get("items");
        for (Map<String, Object> loc : items) {
            if (loc.get("id").equals(id)) {
                return loc;
            }
        }
        return createLocation(id, "Unknown Location", false, "UN");
    }

    public static Map<String, Object> getMockLocationRankings(String locationId, String rankingId) {
        Map<String, Object> response = new HashMap<>();
        List<Map<String, Object>> items = new ArrayList<>();
        
        String locName = "India";
        Map<String, Object> loc = getMockLocation(locationId);
        if (loc != null) {
            locName = (String) loc.get("name");
        }

        boolean isClans = rankingId.startsWith("clans");

        if (isClans) {
            // Mock Clan Rankings
            String[] clanNames = {
                "Elite Warriors", "Clashers " + locName, "Alpha Legion", "Slayer Squad", 
                "Rising Stars", "Infinity Force", "Indian Empire", "Dominatorz", 
                "Royal Knights", "Phoenix Rises", "Thunder Strike", "Dark Knights", 
                "Apex Predators", "Spartans " + locName, "Outlaws", "Silent Assassins"
            };

            for (int i = 0; i < clanNames.length; i++) {
                Map<String, Object> clan = new HashMap<>();
                clan.put("tag", "#2PP" + String.format("%05d", 1000 + i));
                clan.put("name", clanNames[i]);
                clan.put("rank", i + 1);
                clan.put("previousRank", i + 1 + (i % 3 - 1));
                clan.put("clanLevel", 20 - i % 5);
                clan.put("members", 45 + (i % 5));
                clan.put("clanPoints", 55200 - i * 450);

                Map<String, String> badgeUrls = new HashMap<>();
                badgeUrls.put("small", "https://api-assets.clashofclans.com/badges/70/xyz.png");
                badgeUrls.put("medium", "https://api-assets.clashofclans.com/badges/200/xyz.png");
                badgeUrls.put("large", "https://api-assets.clashofclans.com/badges/512/xyz.png");
                clan.put("badgeUrls", badgeUrls);
                
                clan.put("location", loc);
                items.add(clan);
            }
        } else {
            // Mock Player Rankings
            String[] playerNames = {
                "Ketan", "SuperNova", "ClashKing", "Slayer", "Shadow", "Rogue", "Dragon", 
                "Maverick", "Vortex", "Titan", "Phantom", "Legendary", "Zeus", "Thor", 
                "Odin", "Hades"
            };

            for (int i = 0; i < playerNames.length; i++) {
                Map<String, Object> player = new HashMap<>();
                player.put("tag", "#P89" + String.format("%05d", 2000 + i));
                player.put("name", playerNames[i]);
                player.put("rank", i + 1);
                player.put("previousRank", i + 1 + (i % 3 - 1));
                player.put("trophies", 6200 - i * 65);
                player.put("expLevel", 240 - i * 4);
                player.put("townHallLevel", 16 - (i / 8));

                Map<String, Object> clanInfo = new HashMap<>();
                clanInfo.put("tag", "#2PP9999");
                clanInfo.put("name", "Clan Vanguard");
                Map<String, String> badgeUrls = new HashMap<>();
                badgeUrls.put("small", "https://api-assets.clashofclans.com/badges/70/xyz.png");
                clanInfo.put("badgeUrls", badgeUrls);
                player.put("clan", clanInfo);

                items.add(player);
            }
        }

        response.put("items", items);
        return response;
    }

    public static Map<String, Object> getMockLeagues() {
        Map<String, Object> response = new HashMap<>();
        List<Map<String, Object>> items = new ArrayList<>();

        items.add(createLeague(29000022, "Legend League"));
        items.add(createLeague(29000021, "Titan League I"));
        items.add(createLeague(29000020, "Titan League II"));
        items.add(createLeague(29000019, "Titan League III"));
        items.add(createLeague(29000018, "Champion League I"));
        items.add(createLeague(29000017, "Champion League II"));
        items.add(createLeague(29000016, "Champion League III"));
        items.add(createLeague(29000015, "Master League I"));
        items.add(createLeague(29000010, "Crystal League I"));
        items.add(createLeague(29000005, "Gold League I"));

        response.put("items", items);
        return response;
    }

    public static Map<String, Object> getMockLeague(String leagueId) {
        int id = Integer.parseInt(leagueId);
        Map<String, Object> mockLeagues = getMockLeagues();
        List<Map<String, Object>> items = (List<Map<String, Object>>) mockLeagues.get("items");
        for (Map<String, Object> league : items) {
            if (league.get("id").equals(id)) {
                return league;
            }
        }
        return createLeague(id, "Legend League");
    }

    public static Map<String, Object> getMockLeagueSeasons(String leagueId) {
        Map<String, Object> response = new HashMap<>();
        List<Map<String, Object>> items = new ArrayList<>();

        // Generate Legend League seasons
        items.add(Map.of("id", "2026-05"));
        items.add(Map.of("id", "2026-04"));
        items.add(Map.of("id", "2026-03"));
        items.add(Map.of("id", "2026-02"));
        items.add(Map.of("id", "2026-01"));
        items.add(Map.of("id", "2025-12"));
        items.add(Map.of("id", "2025-11"));

        response.put("items", items);
        return response;
    }

    public static Map<String, Object> getMockLeagueSeasonRankings(String leagueId, String seasonId, String type) {
        // Return rankings similar to location rankings
        return getMockLocationRankings("32000006", type); // Use International location rankings as fallback
    }

    private static Map<String, Object> createLocation(int id, String name, boolean isCountry, String countryCode) {
        Map<String, Object> loc = new HashMap<>();
        loc.put("id", id);
        loc.put("name", name);
        loc.put("isCountry", isCountry);
        if (isCountry) {
            loc.put("countryCode", countryCode);
        }
        return loc;
    }

    private static Map<String, Object> createLeague(int id, String name) {
        Map<String, Object> league = new HashMap<>();
        league.put("id", id);
        league.put("name", name);

        Map<String, String> iconUrls = new HashMap<>();
        iconUrls.put("small", "https://api-assets.clashofclans.com/leagues/72/LegendLeague.png");
        iconUrls.put("tiny", "https://api-assets.clashofclans.com/leagues/36/LegendLeague.png");
        iconUrls.put("medium", "https://api-assets.clashofclans.com/leagues/288/LegendLeague.png");
        league.put("iconUrls", iconUrls);

        return league;
    }
}
