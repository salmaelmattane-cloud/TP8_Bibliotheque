<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Livre;

class LivreController extends Controller
{
    public function index()
    {
        $livres = Livre::all();

        return response()->json([
            'message' => 'Liste des livres récupérée avec succès',
            'data' => $livres
        ], 200);
    }

public function show($id)
{
    $livre = Livre::find($id);

    if (!$livre) {
        return response()->json([
            'message' => 'Livre introuvable'
        ], 404);
    }

    return response()->json([
        'message' => 'Livre récupéré avec succès',
        'data' => $livre
    ], 200);
}

public function store(Request $request)
{
    // Validation des données reçues
    $validated = $request->validate([
        'titre' => 'required|string|max:255',
        'auteur' => 'required|string|max:150',
        'prix' => 'required|numeric|min:0',
        'quantite' => 'required|integer|min:0',
    ]);

    // Enregistrement du livre dans la base de données
    $livre = Livre::create($validated);

    // Retourner une réponse JSON
    return response()->json([
        'message' => 'Livre ajouté avec succès',
        'data' => $livre
    ], 201);
}

public function update(Request $request, $id)
{
    // Rechercher le livre
    $livre = Livre::find($id);

    if (!$livre) {
        return response()->json([
            'message' => 'Livre introuvable'
        ], 404);
    }

    // Valider toutes les informations
    $validated = $request->validate([
        'titre' => 'required|string|max:255',
        'auteur' => 'required|string|max:150',
        'prix' => 'required|numeric|min:0',
        'quantite' => 'required|integer|min:0',
    ]);

    // Modifier le livre
    $livre->update($validated);

    return response()->json([
        'message' => 'Livre modifié avec succès',
        'data' => $livre
    ], 200);
}

public function partialUpdate(Request $request, $id)
{
    // Rechercher le livre
    $livre = Livre::find($id);

    if (!$livre) {
        return response()->json([
            'message' => 'Livre introuvable'
        ], 404);
    }

    // Valider uniquement les champs transmis
    $validated = $request->validate([
        'titre' => 'sometimes|required|string|max:255',
        'auteur' => 'sometimes|required|string|max:150',
        'prix' => 'sometimes|required|numeric|min:0',
        'quantite' => 'sometimes|required|integer|min:0',
    ]);

    // Modifier uniquement les champs reçus
    $livre->update($validated);

    return response()->json([
        'message' => 'Livre modifié partiellement avec succès',
        'data' => $livre
    ], 200);
}

public function destroy($id)
{
    $livre = Livre::find($id);

    if (!$livre) {
        return response()->json([
            'message' => 'Livre introuvable'
        ], 404);
    }

    $livre->delete();

    return response()->json([
        'message' => 'Livre supprimé avec succès'
    ], 200);
}

}




