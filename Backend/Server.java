import com.google.gson.Gson;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class Server {
    private static final Gson gson = new Gson();

    public static void main(String[] args) throws Exception {
        // 1. Load dictionary into your Trie once on startup
        trie.loadJson("/Users/riteshjadhav/Projects/DSA-3_TRI_EXAM_PROJECT/Backend/data/dictionary.json");

        // 2. Start HTTP server on port 8080
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);

        // Endpoint 1: GET /search?word=algorithm
        server.createContext("/search", exchange -> {
            String word = getQueryParam(exchange, "word");
            String meaning = trie.getMeaning(word);

            Map<String, Object> response = new HashMap<>();
            response.put("word", word);
            if (meaning != null) {
                response.put("meaning", meaning);
                response.put("found", true);
            } else {
                response.put("meaning", "Word not found in dictionary.");
                response.put("found", false);
            }

            sendJson(exchange, gson.toJson(response));
        });

        // Endpoint 2: GET /suggest?prefix=alg
        server.createContext("/suggest", exchange -> {
            String prefix = getQueryParam(exchange, "prefix");
            List<String> suggestions = (prefix != null && prefix.matches("[a-zA-Z]+"))
                    ? trie.suggestion(prefix)
                    : List.of();

            sendJson(exchange, gson.toJson(suggestions));
        });

        server.start();
        System.out.println("Java Trie server running at http://localhost:8080");
    }

    private static String getQueryParam(HttpExchange exchange, String key) {
        String query = exchange.getRequestURI().getRawQuery();
        if (query == null) return "";
        for (String pair : query.split("&")) {
            String[] parts = pair.split("=", 2);
            if (parts.length == 2 && parts[0].equals(key)) {
                return URLDecoder.decode(parts[1], StandardCharsets.UTF_8).trim();
            }
        }
        return "";
    }

    private static void sendJson(HttpExchange exchange, String json) throws IOException {
        // CORS header so Vite (localhost:5173) is allowed to call Java (localhost:8080)
        exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");

        byte[] bytes = json.getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(200, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(bytes);
        }
    }
}