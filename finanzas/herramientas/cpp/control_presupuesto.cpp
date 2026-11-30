// Compilar: g++ -std=c++17 -O2 -Wall -Wextra control_presupuesto.cpp -o presupuesto
// Calcula gasto total, presupuesto restante y alerta de exceso.
#include <iomanip>
#include <iostream>
int main(){
    double presupuesto, gasto, total=0;
    std::cout<<"Presupuesto del periodo: "; if(!(std::cin>>presupuesto)||presupuesto<0)return 1;
    std::cout<<"Captura gastos positivos (0 termina):\n";
    while(true){std::cout<<"Gasto: ";if(!(std::cin>>gasto)||gasto<0)return 1;if(gasto==0)break;total+=gasto;}
    std::cout<<std::fixed<<std::setprecision(2)<<"Gastado: "<<total<<"\nRestante: "<<presupuesto-total<<'\n';
    if(total>presupuesto)std::cout<<"ALERTA: excediste el presupuesto.\n";
    else std::cout<<"Vas dentro del presupuesto.\n";
}
