"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              Política de Privacidad
            </CardTitle>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Última actualización: 03/06/2025
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-gray-600 dark:text-gray-300">
                En MisVinos valoramos tu privacidad. Esta política describe qué
                datos recopilamos, cómo los usamos y cómo los protegemos.
              </p>

              <div className="space-y-8 mt-6">
                {/* Sección 1 */}
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    1. ¿Qué datos recopilamos?
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Cuando iniciás sesión con Google, Facebook o Twitter,
                    recopilamos:
                  </p>
                  <ul className="list-disc pl-6 mt-2 space-y-2 text-gray-600 dark:text-gray-300">
                    <li>Tu dirección de correo electrónico</li>
                    <li>Un ID único vinculado a tu cuenta de la red social</li>
                  </ul>
                  <p className="mt-3 text-gray-600 dark:text-gray-300">
                    No accedemos a información adicional como contactos,
                    publicaciones, fotos ni otra información personal.
                  </p>
                </section>

                {/* Sección 2 */}
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    2. ¿Para qué usamos tus datos?
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Usamos tu correo electrónico y tu ID social únicamente para:
                  </p>
                  <ul className="list-disc pl-6 mt-2 space-y-2 text-gray-600 dark:text-gray-300">
                    <li>Verificar tu identidad</li>
                    <li>Asociar tu cuenta a tus registros dentro de la app</li>
                  </ul>
                  <p className="mt-3 text-gray-600 dark:text-gray-300">
                    No usamos tus datos con fines publicitarios ni los
                    compartimos con terceros.
                  </p>
                </section>

                {/* Sección 3 */}
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    3. ¿Con quién compartimos tus datos?
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    No compartimos, vendemos ni cedemos tu información personal
                    a terceros. Los datos se almacenan de forma segura en
                    Supabase, nuestro proveedor de autenticación y backend.
                  </p>
                </section>

                {/* Sección 4 */}
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    4. Seguridad
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Aplicamos medidas técnicas y organizativas para proteger tu
                    información. Sin embargo, ningún sistema es 100% seguro.
                  </p>
                </section>

                {/* Sección 5 */}
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    5. Tus derechos
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Podés solicitar la eliminación de tu cuenta y los datos
                    asociados en cualquier momento escribiéndonos a{" "}
                    <a
                      href="mailto:mis.vinos.app@gmail.com"
                      className="text-purple-600 dark:text-purple-400 hover:underline"
                    >
                      mis.vinos.app@gmail.com
                    </a>
                    .
                  </p>
                </section>

                {/* Sección 6 */}
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    6. Cambios a esta política
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Podemos actualizar esta política en el futuro. Publicaremos
                    cualquier cambio en esta misma página. Si continuás usando
                    la app después de una modificación, se considerará que
                    aceptás los nuevos términos.
                  </p>
                </section>

                {/* Sección 7 */}
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    7. Contacto
                  </h2>
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                    <Mail className="h-5 w-5" />
                    <p>
                      Si tenés preguntas o inquietudes sobre esta Política de
                      Privacidad, escribinos a:{" "}
                      <a
                        href="mailto:mis.vinos.app@gmail.com"
                        className="text-purple-600 dark:text-purple-400 hover:underline"
                      >
                        mis.vinos.app@gmail.com
                      </a>
                    </p>
                  </div>
                </section>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
