<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

class SumController extends AbstractController
{
    #[Route('/api/sum', name: 'api_sum', methods: ['POST'])]
    public function sum(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        if (!isset($data['a'], $data['b']) || !is_numeric($data['a']) || !is_numeric($data['b'])) {
            return new JsonResponse(['error' => "Both 'a' and 'b' must be numeric."], 400);
        }

        return new JsonResponse(['sum' => $data['a'] + $data['b']]);
    }
}
