// Compilar: g++ -std=c++17 -O2 -Wall -Wextra algoritmos_basicos.cpp -o algoritmos
// Practica búsqueda binaria y ordenamiento sobre calificaciones.
#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> calificaciones{8, 6, 10, 7, 9, 6, 8};
    std::sort(calificaciones.begin(), calificaciones.end());
    std::cout << "Calificaciones ordenadas: ";
    for (int x : calificaciones) std::cout << x << ' ';
    std::cout << "\nCalificacion a localizar: ";
    int objetivo; if (!(std::cin >> objetivo)) return 1;
    auto it = std::lower_bound(calificaciones.begin(), calificaciones.end(), objetivo);
    if (it != calificaciones.end() && *it == objetivo)
        std::cout << "Encontrada en posicion " << (it-calificaciones.begin()) << '\n';
    else std::cout << "No se encontro.\n";
    std::cout << "Promedio: ";
    double suma=0; for(int x:calificaciones) suma+=x;
    std::cout << suma/calificaciones.size() << '\n';
}
